const express = require("express");
const router = express.Router();
const pool = require("../db/db");
const authMiddleware = require("../middleware/authMiddleware");

// Ensure favorites table exists
const initDb = async () => {
  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS favorites (
        favorite_id SERIAL PRIMARY KEY,
        user_id INT REFERENCES users(user_id) ON DELETE CASCADE,
        property_id INT REFERENCES properties(property_id) ON DELETE CASCADE,
        created_at TIMESTAMPTZ DEFAULT NOW(),
        UNIQUE(user_id, property_id)
      );
    `);
    console.log("✅ Favorites table ensured.");
  } catch (err) {
    console.error("❌ Failed to ensure favorites table:", err);
  }
};
initDb();

// TOGGLE FAVORITE
router.post("/toggle", authMiddleware, async (req, res) => {
  const userId = req.user.user_id ?? req.user.id;
  const { propertyId } = req.body;

  if (!propertyId) {
    return res.status(400).json({ message: "Property ID required" });
  }

  try {
    const existing = await pool.query(
      "SELECT * FROM favorites WHERE user_id = $1 AND property_id = $2",
      [userId, propertyId]
    );

    if (existing.rows.length > 0) {
      await pool.query(
        "DELETE FROM favorites WHERE user_id = $1 AND property_id = $2",
        [userId, propertyId]
      );
      return res.json({ message: "Removed from favorites", isFavorited: false });
    } else {
      await pool.query(
        "INSERT INTO favorites (user_id, property_id) VALUES ($1, $2)",
        [userId, propertyId]
      );
      return res.json({ message: "Added to favorites", isFavorited: true });
    }
  } catch (error) {
    console.error("TOGGLE_FAVORITE ERROR:", error);
    res.status(500).json({ error: error.message });
  }
});

// GET USER FAVORITES (DETAILED)
router.get("/", authMiddleware, async (req, res) => {
  const userId = req.user.user_id ?? req.user.id;
  try {
    const result = await pool.query(
      `SELECT p.* FROM properties p
       JOIN favorites f ON f.property_id = p.property_id
       WHERE f.user_id = $1
       ORDER BY f.created_at DESC`,
      [userId]
    );
    res.json({ favorites: result.rows });
  } catch (error) {
    console.error("GET_FAVORITES ERROR:", error);
    res.status(500).json({ error: error.message });
  }
});

// GET FAVORITE IDS ONLY
router.get("/ids", authMiddleware, async (req, res) => {
  const userId = req.user.user_id ?? req.user.id;
  try {
    const result = await pool.query(
      "SELECT property_id FROM favorites WHERE user_id = $1",
      [userId]
    );
    res.json({ favoriteIds: result.rows.map(r => r.property_id) });
  } catch (error) {
    console.error("GET_FAVORITE_IDS ERROR:", error);
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
