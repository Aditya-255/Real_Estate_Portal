const express = require("express");
const router = express.Router();
const pool = require("../db/db");

router.post("/contact", async (req, res) => {
  try {
    const { firstName, lastName, email, phone, subject, message } = req.body;

    const result = await pool.query(
      "INSERT INTO contacts (first_name, last_name, email, phone, subject, message) VALUES ($1,$2,$3,$4,$5,$6) RETURNING *",
      [firstName, lastName, email, phone, subject, message]
    );

    console.log("✅ CONTACT INSERTED:", result.rows);

    res.json({ message: "Saved successfully" });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;