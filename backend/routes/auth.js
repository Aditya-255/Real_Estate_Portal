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
    ADD COLUMN IF NOT EXISTS updated_at TIMESTAMPTZ DEFAULT NOW();
`);

const ensureUserRoleDefault = pool.query(`
  ALTER TABLE users
    ALTER COLUMN role SET DEFAULT 'user';
`);

const normalizeRole = (roleValue) =>
  (roleValue || "user").toString().trim().toLowerCase();

const ensureAdmin = (req, res, next) => {
  const requesterRole = normalizeRole(req.user?.role);

  if (requesterRole !== "admin") {
    return res.status(403).json({ message: "Admin access required" });
  }

  return next();
};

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
        phone: user.phone,
        avatar: user.avatar,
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

// GET ALL USERS (ADMIN ONLY)
router.get(
  "/users",
  require("../middleware/authMiddleware"),
  ensureAdmin,
  async (_, res) => {
    try {
      const result = await pool.query(
        `SELECT
           u.user_id,
           u.full_name,
           u.email,
           u.phone,
           u.city,
           u.role,
           u.created_at,
           COALESCE(
             COUNT(*) FILTER (
               WHERE p.property_id IS NOT NULL
               AND LOWER(COALESCE(p.purpose, '')) IN ('sale', 'for sale')
             ),
             0
           )::INT AS properties_for_sale,
           COALESCE(
             COUNT(*) FILTER (
               WHERE p.property_id IS NOT NULL
               AND LOWER(COALESCE(p.purpose, '')) IN ('rent', 'for rent')
             ),
             0
           )::INT AS properties_for_rent
         FROM users u
         LEFT JOIN properties p ON p.user_id = u.user_id
         GROUP BY u.user_id
         ORDER BY u.created_at DESC NULLS LAST, u.user_id DESC`
      );

      const users = result.rows.map((user) => ({
        ...user,
        role: normalizeRole(user.role),
      }));

      return res.json({ users });
    } catch (err) {
      console.error("GET_USERS ERROR:", err);
      return res.status(500).json({ message: "Server error" });
    }
  }
);

// GET RECENT USERS (ADMIN ONLY)
router.get(
  "/users/recent",
  require("../middleware/authMiddleware"),
  ensureAdmin,
  async (req, res) => {
    try {
      const requestedLimit = Number(req.query.limit);
      const limit = Number.isFinite(requestedLimit) && requestedLimit > 0
        ? Math.min(requestedLimit, 50)
        : 10;

      const result = await pool.query(
        `SELECT
           u.user_id,
           u.full_name,
           u.email,
           u.phone,
           u.city,
           u.role,
           u.created_at,
           COALESCE(COUNT(p.property_id), 0)::INT AS total_properties
         FROM users u
         LEFT JOIN properties p ON p.user_id = u.user_id
         GROUP BY u.user_id
         ORDER BY u.created_at DESC NULLS LAST, u.user_id DESC
         LIMIT $1`,
        [limit]
      );

      const users = result.rows.map((user) => ({
        ...user,
        role: normalizeRole(user.role),
      }));

      return res.json({ users });
    } catch (err) {
      console.error("GET_RECENT_USERS ERROR:", err);
      return res.status(500).json({ message: "Server error" });
    }
  }
);

// UPDATE USER (ADMIN ONLY)
router.put(
  "/users/:id",
  require("../middleware/authMiddleware"),
  ensureAdmin,
  async (req, res) => {
    try {
      const userId = Number(req.params.id);
      const { full_name, email, phone, city, role } = req.body;

      if (!userId) {
        return res.status(400).json({ message: "Invalid user id." });
      }

      const cleanedName = (full_name || "").trim();
      const cleanedEmail = (email || "").toLowerCase().trim();
      const cleanedPhone = (phone || "").trim();
      const cleanedCity = (city || "").trim();
      const cleanedRole = normalizeRole(role);

      if (!cleanedName || !cleanedEmail || !cleanedPhone || !cleanedCity) {
        return res.status(400).json({ message: "Name, email, phone and city are required." });
      }

      if (!["admin", "user"].includes(cleanedRole)) {
        return res.status(400).json({ message: "Role must be admin or user." });
      }

      const emailInUse = await pool.query(
        "SELECT user_id FROM users WHERE email = $1 AND user_id <> $2",
        [cleanedEmail, userId]
      );

      if (emailInUse.rows.length > 0) {
        return res.status(400).json({ message: "Email already in use." });
      }

      const result = await pool.query(
        `UPDATE users
         SET full_name = $1,
             email = $2,
             phone = $3,
             city = $4,
             role = $5,
             updated_at = NOW()
         WHERE user_id = $6
         RETURNING user_id, full_name, email, phone, city, role, created_at`,
        [cleanedName, cleanedEmail, cleanedPhone, cleanedCity, cleanedRole, userId]
      );

      if (result.rows.length === 0) {
        return res.status(404).json({ message: "User not found." });
      }

      return res.json({
        message: "User updated successfully",
        user: {
          ...result.rows[0],
          role: normalizeRole(result.rows[0].role),
        },
      });
    } catch (err) {
      console.error("UPDATE_USER_ADMIN ERROR:", err);
      return res.status(500).json({ message: "Server error" });
    }
  }
);

// DELETE USER (ADMIN ONLY)
router.delete(
  "/users/:id",
  require("../middleware/authMiddleware"),
  ensureAdmin,
  async (req, res) => {
    try {
      const userId = Number(req.params.id);
      const requesterUserId = req.user?.user_id ?? req.user?.id;

      if (!userId) {
        return res.status(400).json({ message: "Invalid user id." });
      }

      if (Number(requesterUserId) === userId) {
        return res.status(400).json({ message: "You cannot delete your own account." });
      }

      await pool.query("DELETE FROM properties WHERE user_id = $1", [userId]);

      const result = await pool.query(
        "DELETE FROM users WHERE user_id = $1 RETURNING user_id",
        [userId]
      );

      if (result.rows.length === 0) {
        return res.status(404).json({ message: "User not found." });
      }

      return res.json({ message: "User deleted successfully.", user_id: userId });
    } catch (err) {
      console.error("DELETE_USER_ADMIN ERROR:", err);
      return res.status(500).json({ message: "Server error" });
    }
  }
);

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

// Helper function to create email transporter
const createTransporter = () => {
  const host = process.env.SMTP_HOST;
  const port = Number(process.env.SMTP_PORT || 587);
  const secure = String(process.env.SMTP_SECURE || "false").toLowerCase() === "true" || port === 465;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;

  if (!host || !user || !pass) {
    console.warn("⚠️ SMTP NOT FULLY CONFIGURED");
    return null;
  }

  try {
    return nodemailer.createTransport({
      host,
      port,
      secure,
      auth: { user, pass },
    });
  } catch (err) {
    console.error("❌ FAILED TO CREATE TRANSPORTER:", err.message);
    return null;
  }
};

// Helper function to generate OTP
const generateOTP = () => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};

// Initialize OTP table if it doesn't exist
pool.query(`
  CREATE TABLE IF NOT EXISTS password_reset_otps (
    id SERIAL PRIMARY KEY,
    user_id INT NOT NULL,
    otp VARCHAR(6) NOT NULL,
    created_at TIMESTAMP DEFAULT NOW(),
    expires_at TIMESTAMP DEFAULT NOW() + INTERVAL '15 minutes',
    is_used BOOLEAN DEFAULT FALSE,
    FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE
  );
`).catch(err => console.error("Error creating OTP table:", err));

// FORGOT PASSWORD - Send OTP via Email
router.post("/forgot-password", async (req, res) => {
  try {
    const { email } = req.body;
    const normalizedEmail = (email || "").toLowerCase().trim();

    if (!normalizedEmail) {
      return res.status(400).json({ message: "Email is required" });
    }

    // Check if user exists
    const userResult = await pool.query(
      "SELECT user_id, full_name, email FROM users WHERE email = $1",
      [normalizedEmail]
    );

    if (userResult.rows.length === 0) {
      return res.status(404).json({ message: "User not found" });
    }

    const user = userResult.rows[0];
    const otp = generateOTP();

    // Save OTP to database
    await pool.query(
      "INSERT INTO password_reset_otps (user_id, otp) VALUES ($1, $2)",
      [user.user_id, otp]
    );

    // Send email with OTP
    const transporter = createTransporter();
    if (!transporter) {
      console.warn("⚠️ Email not sent - SMTP not configured. OTP: " + otp);
      return res.status(500).json({ message: "Email service not available" });
    }

    const htmlBody = `
      <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #1f2937;">
        <h2 style="color: #10AC84;">Password Reset Request</h2>
        <hr style="border: none; border-top: 2px solid #10AC84; margin: 20px 0;">
        
        <p>Hello ${user.full_name},</p>
        <p>We received a request to reset your password. Use the OTP below to proceed:</p>
        
        <div style="background-color: #f3f4f6; padding: 20px; border-radius: 8px; margin: 20px 0; text-align: center;">
          <h1 style="color: #10AC84; letter-spacing: 2px; margin: 0;">${otp}</h1>
        </div>
        
        <p><strong>This OTP will expire in 15 minutes.</strong></p>
        <p>If you didn't request this, please ignore this email.</p>
        
        <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 20px 0;">
        <p style="color: #6b7280; font-size: 12px;">Real Estate Portal Team</p>
      </div>
    `;

    await transporter.sendMail({
      from: process.env.EMAIL_FROM || process.env.SMTP_USER,
      to: user.email,
      subject: "Password Reset OTP - Real Estate Portal",
      html: htmlBody,
    });

    console.log(`✅ OTP sent to ${user.email}`);
    return res.json({ message: "OTP sent to your email" });
  } catch (err) {
    console.error("FORGOT_PASSWORD ERROR:", err);
    return res.status(500).json({ message: "Server error" });
  }
});

// VERIFY OTP
router.post("/verify-otp", async (req, res) => {
  try {
    const { email, otp } = req.body;
    const normalizedEmail = (email || "").toLowerCase().trim();

    if (!normalizedEmail || !otp) {
      return res.status(400).json({ message: "Email and OTP are required" });
    }

    // Find user
    const userResult = await pool.query(
      "SELECT user_id FROM users WHERE email = $1",
      [normalizedEmail]
    );

    if (userResult.rows.length === 0) {
      return res.status(404).json({ message: "User not found" });
    }

    const user = userResult.rows[0];

    // Check OTP validity
    const otpResult = await pool.query(
      `SELECT * FROM password_reset_otps 
       WHERE user_id = $1 AND otp = $2 AND is_used = FALSE AND expires_at > NOW()
       ORDER BY created_at DESC LIMIT 1`,
      [user.user_id, otp.toString()]
    );

    if (otpResult.rows.length === 0) {
      return res.status(400).json({ message: "Invalid or expired OTP" });
    }

    // Mark OTP as used
    await pool.query(
      "UPDATE password_reset_otps SET is_used = TRUE WHERE id = $1",
      [otpResult.rows[0].id]
    );

    // Generate a temporary reset token (valid for 30 minutes)
    const resetToken = jwt.sign(
      { user_id: user.user_id, type: "password_reset" },
      process.env.JWT_SECRET,
      { expiresIn: "30m" }
    );

    return res.json({ message: "OTP verified", resetToken });
  } catch (err) {
    console.error("VERIFY_OTP ERROR:", err);
    return res.status(500).json({ message: "Server error" });
  }
});

// RESET PASSWORD
router.post("/reset-password", async (req, res) => {
  try {
    const { resetToken, newPassword, confirmPassword } = req.body;

    if (!resetToken || !newPassword || !confirmPassword) {
      return res.status(400).json({ message: "All fields are required" });
    }

    if (newPassword.length < 6) {
      return res.status(400).json({ message: "Password must be at least 6 characters" });
    }

    if (newPassword !== confirmPassword) {
      return res.status(400).json({ message: "Passwords do not match" });
    }

    // Verify token
    let decoded;
    try {
      decoded = jwt.verify(resetToken, process.env.JWT_SECRET);
    } catch {
      return res.status(400).json({ message: "Invalid or expired reset token" });
    }

    if (decoded.type !== "password_reset") {
      return res.status(400).json({ message: "Invalid token type" });
    }

    // Hash new password
    const password_hash = await bcrypt.hash(newPassword, 10);

    // Update password in database
    const result = await pool.query(
      "UPDATE users SET password_hash = $1, updated_at = NOW() WHERE user_id = $2 RETURNING user_id, email",
      [password_hash, decoded.user_id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "User not found" });
    }

    return res.json({ message: "Password reset successfully" });
  } catch (err) {
    console.error("RESET_PASSWORD ERROR:", err);
    return res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;