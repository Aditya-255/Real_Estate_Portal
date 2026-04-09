const express = require("express");
const router = express.Router();
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const pool = require("../db/db");

const ensureUserProfileColumns = pool.query(`
  ALTER TABLE users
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

ensureUserProfileColumns.catch((err) => {
  console.error("Failed to ensure user profile columns:", err);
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
      "INSERT INTO users (full_name, email, password_hash) VALUES ($1,$2,$3) RETURNING user_id, full_name, email, created_at",
      [full_name, normalizedEmail, password_hash]
    );

    const user = result.rows[0];

    const token = jwt.sign(
      { user_id: user.user_id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.json({ token, user });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }

  console.log("USER ID:", req.user?.user_id);
});

// LOGIN
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const result = await pool.query(
      "SELECT * FROM users WHERE email = $1",
      [email.toLowerCase()]
    );

    if (result.rows.length === 0) {
      return res.status(400).json({ message: "User not found" });
    }

    const user = result.rows[0];

    const isMatch = await bcrypt.compare(password, user.password_hash);

    if (!isMatch) {
      return res.status(400).json({ message: "Invalid password" });
    }

    const token = jwt.sign(
      { user_id: user.user_id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.json({
      token,
      user: {
        user_id: user.user_id,
        full_name: user.full_name,
        email: user.email,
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
    "SELECT user_id, full_name, email, created_at, phone, avatar, city, street, state, zip, country, dob, gender FROM users WHERE user_id=$1",
    [userId]
  );

  res.json({ user: result.rows[0] });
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
       RETURNING user_id, full_name, email, created_at, phone, avatar, city, street, state, zip, country, dob, gender`,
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
      user: result.rows[0],
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;