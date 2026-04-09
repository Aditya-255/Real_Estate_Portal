const express = require("express");
const router = express.Router();
const pool = require("../db/db");

const authMiddleware = require("../middleware/authMiddleware");

// ADD PROPERTY
router.post("/add", authMiddleware, async (req, res) => {
  try {
    const user_id = req.user?.user_id ?? req.user?.id;

    console.log("ADD_PROPERTY user payload:", req.user);
    console.log("ADD_PROPERTY resolved user_id:", user_id);

    if (!user_id) {
      return res.status(401).json({ message: "Unauthorized: missing user id" });
    }

    const {
      title,
      purpose,
      propertyType,
      price,
      city,
      locality,
      googleMapUrl,
      bedrooms,
      bathrooms,
      areaSize,
      propertyAge,
      furnishing,
      facing,
      availability,
      priceNegotiable,
      description,
      images,
    } = req.body;

    const result = await pool.query(
      `INSERT INTO properties (
        user_id, title, purpose, property_type, price,
        city, locality, google_map_url,
        bedrooms, bathrooms, area_size, property_age,
        furnishing, facing, availability,
        price_negotiable, description, images
      )
      VALUES (
        $1,$2,$3,$4,$5,
        $6,$7,$8,
        $9,$10,$11,$12,
        $13,$14,$15,
        $16,$17,$18
      )
      RETURNING *`,
      [
        user_id, 
        title,
        purpose,
        propertyType,
        price,
        city,
        locality,
        googleMapUrl,
        bedrooms,
        bathrooms,
        areaSize,
        propertyAge,
        furnishing,
        facing,
        availability,
        priceNegotiable === "yes",
        description,
        images,
      ]
    );

    res.json({
      message: "Property added successfully",
      data: result.rows[0],
    });
  } catch (error) {
    console.error("ADD_PROPERTY ERROR:", error);
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;