const express = require("express");
const router = express.Router();
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const pool = require("../db/db");

// ──────────────────────────────────────────
// POST /api/auth/signup
// ──────────────────────────────────────────
router.post("/signup", async (req, res) => {

    console.log("🔥 SIGNUP HIT");
    console.log("BODY:", req.body);
  const { full_name, email, password } = req.body;
    const normalizedEmail = email.toLowerCase();

  try {
    // 1. Check all fields present
    if (!full_name || !email || !password) {
      return res.status(400).json({ message: "All fields are required." });
    }

    // 2. Check if user already exists
    const existingUser = await pool.query(
      "SELECT * FROM users WHERE email = $1",
      [email]
    );
    if (existingUser.rows.length > 0) {
      return res.status(409).json({ message: "Email already registered." });
    }

    // 3. Hash password
    const salt = await bcrypt.genSalt(10);
    const password_hash = await bcrypt.hash(password, salt);

    // 4. Insert user into DB
    const result = await pool.query(
      "INSERT INTO users (full_name, email, password_hash) VALUES ($1, $2, $3) RETURNING id, full_name, email, created_at",
      [full_name, email, password_hash]
    );
    console.log("✅ INSERT RESULT:", result.rows);

    const user = result.rows[0];

    // 5. Generate JWT
    const token = jwt.sign(
      { id: user.id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    return res.status(201).json({
      message: "Account created successfully!",
      token,
      user: { id: user.id, full_name: user.full_name, email: user.email },
    });

  } catch (err) {
    console.error("Signup error:", err);
    return res.status(500).json({ message: "Internal server error." });
  }
});

// ──────────────────────────────────────────
// POST /api/auth/login
// ──────────────────────────────────────────
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    // 1. Validation
    if (!email || !password) {
      return res.status(400).json({ message: "All fields required" });
    }

    // 2. Find user
    const result = await pool.query(
      "SELECT * FROM users WHERE email = $1",
      [email.toLowerCase()]
    );

    if (result.rows.length === 0) {
      return res.status(400).json({ message: "User not found" });
    }

    const user = result.rows[0];

    // 3. Compare hashed password ✅
    const isMatch = await bcrypt.compare(password, user.password_hash);

    if (!isMatch) {
      return res.status(400).json({ message: "Invalid password" });
    }

    // 4. Generate JWT (same as signup)
    const token = jwt.sign(
      { id: user.id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    // 5. Success response
    res.json({
      token,
      user: {
        id: user.id,
        full_name: user.full_name,
        email: user.email,
      },
    });

  } catch (err) {
    console.error("🔥 LOGIN ERROR:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// ──────────────────────────────────────────
// GET /api/auth/me  (protected route test)
// ──────────────────────────────────────────
router.get("/me", require("../middleware/authMiddleware"), async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT id, full_name, email, created_at FROM users WHERE id = $1",
      [req.user.id]
    );
    return res.status(200).json({ user: result.rows[0] });
  } catch (err) {
    return res.status(500).json({ message: "Internal server error." });
  }
});

module.exports = router;