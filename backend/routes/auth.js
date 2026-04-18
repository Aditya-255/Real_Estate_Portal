const express = require("express");
const router = express.Router();
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const pool = require("../db/db");
const nodemailer = require("nodemailer");

const ensureUserProfileColumns = pool.query(`
  ALTER TABLE users
    ADD COLUMN IF NOT EXISTS role TEXT DEFAULT 'user',
    ADD COLUMN IF NOT EXISTS phone TEXT,
    ADD COLUMN IF NOT EXISTS avatar TEXT,
    ADD COLUMN IF NOT EXISTS city TEXT,
    ADD COLUMN IF NOT EXISTS street TEXT,
    ADD COLUMN IF NOT EXISTS state TEXT,
    ADD COLUMN IF NOT EXISTS zip TEXT,
    ADD COLUMN IF NOT EXISTS country TEXT,
    ADD COLUMN IF NOT EXISTS dob DATE,
    ADD COLUMN IF NOT EXISTS gender TEXT,
    ADD COLUMN IF NOT EXISTS reset_otp TEXT,
    ADD COLUMN IF NOT EXISTS reset_otp_expires_at TIMESTAMPTZ,
    ADD COLUMN IF NOT EXISTS updated_at TIMESTAMPTZ DEFAULT NOW();
`);

const ensureUserRoleDefault = pool.query(`
  ALTER TABLE users
    ALTER COLUMN role SET DEFAULT 'user';
`);

const normalizeRole = (roleValue) =>
  (roleValue || "user").toString().trim().toLowerCase();

ensureUserProfileColumns.catch((err) => {
  console.error("Failed to ensure user profile columns:", err);
});

ensureUserRoleDefault.catch((err) => {
  console.error("Failed to ensure user role default:", err);
});

// SIGNUP
router.post("/signup", async (req, res) => {
  try {
    const { full_name, email, password } = req.body;
    const normalizedEmail = email.toLowerCase();

    if (!full_name || !email || !password) {
      return res.status(400).json({ message: "All fields required" });
    }

    const existingUser = await pool.query(
      "SELECT * FROM users WHERE email = $1",
      [normalizedEmail]
    );

    if (existingUser.rows.length > 0) {
      return res.status(400).json({ message: "User already exists" });
    }

    const password_hash = await bcrypt.hash(password, 10);

    const result = await pool.query(
      "INSERT INTO users (full_name, email, password_hash, role) VALUES ($1,$2,$3,$4) RETURNING user_id, full_name, email, role, created_at",
      [full_name, normalizedEmail, password_hash, "user"]
    );

    const user = {
      ...result.rows[0],
      role: normalizeRole(result.rows[0]?.role),
    };

    const token = jwt.sign(
      {
        user_id: user.user_id,
        email: user.email,
        role: normalizeRole(user.role),
      },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.json({ token, user });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// LOGIN
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const normalizedEmail = (email || "").toLowerCase().trim();

    if (!normalizedEmail || !password) {
      return res.status(400).json({ message: "Email and password are required" });
    }

    const result = await pool.query(
      "SELECT * FROM users WHERE email = $1",
      [normalizedEmail]
    );

    if (result.rows.length === 0) {
      return res.status(400).json({ message: "User not found" });
    }

    const user = result.rows[0];

    const isMatch = await bcrypt.compare(password, user.password_hash);

    if (!isMatch) {
      return res.status(400).json({ message: "Invalid password" });
    }

    const normalizedRole = normalizeRole(user.role);

    const token = jwt.sign(
      {
        user_id: user.user_id,
        email: user.email,
        role: normalizedRole,
      },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.json({
      token,
      user: {
        user_id: user.user_id,
        full_name: user.full_name,
        email: user.email,
        role: normalizedRole,
      },
    });

  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// GET PROFILE
router.get("/me", require("../middleware/authMiddleware"), async (req, res) => {
  const userId = req.user.user_id ?? req.user.id;

  const result = await pool.query(
    "SELECT user_id, full_name, email, role, created_at, phone, avatar, city, street, state, zip, country, dob, gender FROM users WHERE user_id=$1",
    [userId]
  );

  const user = result.rows[0]
    ? {
        ...result.rows[0],
        role: normalizeRole(result.rows[0].role),
      }
    : null;

  res.json({ user });
});

// UPDATE PROFILE
router.put("/me", require("../middleware/authMiddleware"), async (req, res) => {
  try {
    const userId = req.user.user_id ?? req.user.id;
    const {
      full_name,
      email,
      phone,
      avatar,
      city,
      street,
      state,
      zip,
      country,
      dob,
      gender,
      currentPassword,
      newPassword,
      confirmPassword,
    } = req.body;

    const normalizedEmail = email ? email.toLowerCase().trim() : "";

    const requiredFields = {
      full_name: full_name?.trim(),
      email: normalizedEmail,
      phone: phone?.trim(),
      city: city?.trim(),
      street: street?.trim(),
      state: state?.trim(),
      zip: zip?.trim(),
      country: country?.trim(),
      dob: dob?.trim(),
      gender: gender?.trim(),
    };

    const missingField = Object.entries(requiredFields).find(([, value]) => !value);

    if (missingField) {
      return res.status(400).json({ message: `${missingField[0]} is required.` });
    }

    const duplicateEmail = await pool.query(
      "SELECT user_id FROM users WHERE email = $1 AND user_id <> $2",
      [normalizedEmail, userId]
    );

    if (duplicateEmail.rows.length > 0) {
      return res.status(400).json({ message: "Email already in use." });
    }

    const currentUserResult = await pool.query(
      "SELECT password_hash FROM users WHERE user_id = $1",
      [userId]
    );

    if (currentUserResult.rows.length === 0) {
      return res.status(404).json({ message: "User not found" });
    }

    let passwordHash = currentUserResult.rows[0].password_hash;

    const wantsPasswordChange =
      currentPassword?.trim() || newPassword?.trim() || confirmPassword?.trim();

    if (wantsPasswordChange) {
      if (!currentPassword?.trim() || !newPassword?.trim() || !confirmPassword?.trim()) {
        return res.status(400).json({ message: "Complete all password fields to change password." });
      }

      if (newPassword.length < 6) {
        return res.status(400).json({ message: "New password must be at least 6 characters." });
      }

      if (newPassword !== confirmPassword) {
        return res.status(400).json({ message: "Passwords do not match." });
      }

      const isMatch = await bcrypt.compare(currentPassword, passwordHash);

      if (!isMatch) {
        return res.status(400).json({ message: "Current password is incorrect." });
      }

      passwordHash = await bcrypt.hash(newPassword, 10);
    }

    const result = await pool.query(
      `UPDATE users
       SET full_name = $1,
           email = $2,
           phone = $3,
           avatar = $4,
           city = $5,
           street = $6,
           state = $7,
           zip = $8,
           country = $9,
           dob = $10,
           gender = $11,
           password_hash = $12,
           updated_at = NOW()
       WHERE user_id = $13
      RETURNING user_id, full_name, email, role, created_at, phone, avatar, city, street, state, zip, country, dob, gender`,
      [
        full_name.trim(),
        normalizedEmail,
        phone.trim(),
        avatar?.trim() || null,
        city.trim(),
        street.trim(),
        state.trim(),
        zip.trim(),
        country.trim(),
        dob.trim(),
        gender.trim(),
        passwordHash,
        userId,
      ]
    );

    return res.json({
      message: "Profile updated successfully",
      user: {
        ...result.rows[0],
        role: normalizeRole(result.rows[0]?.role),
      },
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
});

// ====== FORGOT PASSWORD FLOW ======

// Configure Nodemailer
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER || "test@gmail.com",
    pass: process.env.EMAIL_PASS || "dummy_pass",
  },
});

router.post("/forgot-password", async (req, res) => {
  try {
    const { email } = req.body;
    const normalizedEmail = (email || "").toLowerCase().trim();

    if (!normalizedEmail) {
      return res.status(400).json({ message: "Email is required" });
    }

    const userRes = await pool.query("SELECT user_id FROM users WHERE email = $1", [normalizedEmail]);
    if (userRes.rows.length === 0) {
      return res.status(404).json({ message: "No account found with that email." });
    }

    const otp = Math.floor(100000 + Math.random() * 900000).toString(); // 6 digits

    // Update user with OTP and expiration (10 mins)
    await pool.query(
      "UPDATE users SET reset_otp = $1, reset_otp_expires_at = NOW() + INTERVAL '10 minutes' WHERE email = $2",
      [otp, normalizedEmail]
    );

    // Provide OTP in console
    console.log("====================================");
    console.log(`[DEV OTP NOTIFICATION] OTP for ${normalizedEmail} is: ${otp}`);
    console.log("====================================");

    if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
      await transporter.sendMail({
        from: process.env.EMAIL_USER,
        to: normalizedEmail,
        subject: "Your Password Reset OTP - Real Estate Portal",
        html: `
        <div style="font-family: 'Poppins', Arial, sans-serif; max-width: 600px; margin: 0 auto; background-color: #F5F7FA; padding: 40px 20px; border-radius: 12px;">
          <div style="text-align: center; margin-bottom: 30px;">
            <h1 style="color: #10AC84; margin: 0; font-size: 28px; font-weight: 800; font-family: 'Merriweather', serif;">Real Estate Portal</h1>
          </div>
          <div style="background-color: #ffffff; padding: 40px 30px; border-radius: 12px; box-shadow: 0 4px 15px rgba(0,0,0,0.05); text-align: center;">
            <h2 style="color: #1f2937; margin-top: 0; font-size: 22px; font-weight: 700;">Password Reset Verification</h2>
            <p style="color: #6b7280; font-size: 15px; line-height: 1.6; margin-bottom: 30px;">
              Hello,<br/><br/>
              We received a request to securely reset the password for your account. Please use the verification code below to authorize this change.
            </p>
            <div style="background-color: rgba(16, 172, 132, 0.05); border: 2px dashed #10AC84; padding: 20px; border-radius: 8px; margin: 0 auto; width: fit-content;">
              <h3 style="color: #10AC84; margin: 0; font-size: 36px; letter-spacing: 8px; font-weight: 800;">${otp}</h3>
            </div>
            <p style="color: #9ca3af; font-size: 13px; margin-top: 30px;">
              This secure code is valid for <strong>10 minutes</strong>. If you did not request this password reset, please safely ignore this email or contact support if you have concerns.
            </p>
          </div>
          <div style="text-align: center; color: #9ca3af; font-size: 12px; margin-top: 25px;">
            &copy; ${new Date().getFullYear()} Real Estate Portal. All rights reserved.
          </div>
        </div>
        `,
      });
    }

    return res.json({ message: "OTP sent successfully." });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
});

router.post("/verify-otp", async (req, res) => {
  try {
    const { email, otp } = req.body;
    const normalizedEmail = (email || "").toLowerCase().trim();

    if (!normalizedEmail || !otp) {
      return res.status(400).json({ message: "Email and OTP are required." });
    }

    const userRes = await pool.query(
      "SELECT user_id, reset_otp, reset_otp_expires_at FROM users WHERE email = $1",
      [normalizedEmail]
    );

    if (userRes.rows.length === 0) {
      return res.status(400).json({ message: "Invalid request." });
    }

    const user = userRes.rows[0];

    if (!user.reset_otp || user.reset_otp !== otp) {
      return res.status(400).json({ message: "Invalid OTP." });
    }

    if (new Date(user.reset_otp_expires_at) < new Date()) {
      return res.status(400).json({ message: "OTP has expired." });
    }

    return res.json({ message: "OTP verified successfully." });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
});

router.post("/reset-password", async (req, res) => {
  try {
    const { email, otp, newPassword } = req.body;
    const normalizedEmail = (email || "").toLowerCase().trim();

    if (!normalizedEmail || !otp || !newPassword) {
      return res.status(400).json({ message: "All fields are required." });
    }

    if (newPassword.length < 6) {
      return res.status(400).json({ message: "New password must be at least 6 characters." });
    }

    const userRes = await pool.query(
      "SELECT user_id, reset_otp, reset_otp_expires_at FROM users WHERE email = $1",
      [normalizedEmail]
    );

    if (userRes.rows.length === 0) {
      return res.status(400).json({ message: "Invalid request." });
    }

    const user = userRes.rows[0];

    if (!user.reset_otp || user.reset_otp !== otp) {
      return res.status(400).json({ message: "Invalid OTP." });
    }

    if (new Date(user.reset_otp_expires_at) < new Date()) {
      return res.status(400).json({ message: "OTP has expired. Please request a new one." });
    }

    const passwordHash = await bcrypt.hash(newPassword, 10);

    await pool.query(
      "UPDATE users SET password_hash = $1, reset_otp = NULL, reset_otp_expires_at = NULL WHERE email = $2",
      [passwordHash, normalizedEmail]
    );

    return res.json({ message: "Password updated successfully." });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;