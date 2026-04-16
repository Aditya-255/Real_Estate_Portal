const express = require("express");
const router = express.Router();
const pool = require("../db/db");
const authMiddleware = require("../middleware/authMiddleware");

// ADD FAVORITE
router.post("/add", authMiddleware, async (req, res) => {
  try {
    const user_id = req.user?.user_id ?? req.user?.id;
    const { property_id } = req.body;

    if (!user_id) return res.status(401).json({ message: "Unauthorized" });
    if (!property_id) return res.status(400).json({ message: "Property ID required" });

    try {
      await pool.query(
        `INSERT INTO favorites (user_id, property_id) VALUES ($1, $2) RETURNING *`,
        [user_id, property_id]
      );
      res.json({ message: "Added to favorites" });
    } catch (dbError) {
      if (dbError.code === '23505') { 
        res.json({ message: "Already in favorites" });
      } else {
        throw dbError;
      }
    }
  } catch (error) {
    console.error("ADD_FAVORITE ERROR:", error);
    res.status(500).json({ error: error.message });
  }
});

// REMOVE FAVORITE
router.delete("/remove/:property_id", authMiddleware, async (req, res) => {
  try {
    const user_id = req.user?.user_id ?? req.user?.id;
    const property_id = Number(req.params.property_id);

    if (!user_id) return res.status(401).json({ message: "Unauthorized" });

    await pool.query(
      `DELETE FROM favorites WHERE user_id = $1 AND property_id = $2`,
      [user_id, property_id]
    );

    res.json({ message: "Removed from favorites" });
  } catch (error) {
    console.error("REMOVE_FAVORITE ERROR:", error);
    res.status(500).json({ error: error.message });
  }
});

// GET MY FAVORITES
router.get("/my", authMiddleware, async (req, res) => {
  try {
    const user_id = req.user?.user_id ?? req.user?.id;
    if (!user_id) return res.status(401).json({ message: "Unauthorized" });

    const result = await pool.query(
      `SELECT f.favorite_id, 
              p.property_id, p.title, p.price, p.city, p.locality, 
              p.images, p.purpose, p.property_type, p.bedrooms, p.bathrooms, p.area_size
       FROM favorites f
       JOIN properties p ON f.property_id = p.property_id
       WHERE f.user_id = $1
       ORDER BY f.created_at DESC`,
      [user_id]
    );

    res.json({ favorites: result.rows });
  } catch (error) {
    console.error("GET_MY_FAVORITES ERROR:", error);
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
