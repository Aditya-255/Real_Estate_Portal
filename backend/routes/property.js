const express = require("express");
const router = express.Router();
const pool = require("../db/db");
const path = require("path");
const fs = require("fs");
const multer = require("multer");

const authMiddleware = require("../middleware/authMiddleware");

const uploadsDir = path.join(__dirname, "..", "uploads", "properties");
fs.mkdirSync(uploadsDir, { recursive: true });

const storage = multer.diskStorage({
  destination: (_, __, callback) => callback(null, uploadsDir),
  filename: (_, file, callback) => {
    const safeName = file.originalname.replace(/[^a-zA-Z0-9._-]/g, "_");
    callback(null, `${Date.now()}-${safeName}`);
  },
});

const upload = multer({ storage });

const parseJsonArray = (value) => {
  if (Array.isArray(value)) return value;
  if (!value) return [];

  if (typeof value === "string") {
    try {
      const parsed = JSON.parse(value);
      return Array.isArray(parsed) ? parsed : [value];
    } catch {
      return [value];
    }
  }

  return [value];
};

const buildImageUrl = (req, fileName) =>
  `${req.protocol}://${req.get("host")}/uploads/properties/${fileName}`;

const resolveImages = (req) => {
  const uploadedImages = (req.files || []).map((file) => buildImageUrl(req, file.filename));
  const existingImages = parseJsonArray(req.body.existingImages).filter(Boolean);

  return [...existingImages, ...uploadedImages];
};

// ADD PROPERTY
router.post("/add", authMiddleware, upload.array("images", 10), async (req, res) => {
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
    } = req.body;
    const images = resolveImages(req);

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

// GET LOGGED-IN USER PROPERTIES
router.get("/my", authMiddleware, async (req, res) => {
  try {
    const user_id = req.user?.user_id ?? req.user?.id;

    if (!user_id) {
      return res.status(401).json({ message: "Unauthorized: missing user id" });
    }

    const result = await pool.query(
      `SELECT * FROM properties WHERE user_id = $1 ORDER BY created_at DESC NULLS LAST, property_id DESC`,
      [user_id]
    );

    res.json({ properties: result.rows });
  } catch (error) {
    console.error("GET_MY_PROPERTIES ERROR:", error);
    res.status(500).json({ error: error.message });
  }
});

// GET ALL PROPERTIES
router.get("/", async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT * FROM properties ORDER BY created_at DESC`
    );
    res.json({ properties: result.rows });
  } catch (error) {
    console.error("GET_ALL_PROPERTIES ERROR:", error);
    res.status(500).json({ error: error.message });
  }
});

// GET SINGLE PROPERTY DETAILS (WITH OWNER DATA)
router.get("/:id", async (req, res) => {
  try {
    const propertyId = Number(req.params.id);

    if (!propertyId) {
      return res.status(400).json({ message: "Invalid property id" });
    }

    const result = await pool.query(
      `SELECT p.*,
              u.full_name as owner_name, 
              u.email as owner_email, 
              u.phone as owner_phone, 
              u.avatar as owner_avatar
       FROM properties p
       JOIN users u ON p.user_id = u.user_id
       WHERE p.property_id = $1`,
      [propertyId]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Property not found" });
    }

    res.json({ property: result.rows[0] });
  } catch (error) {
    console.error("GET_PROPERTY_DETAILS ERROR:", error);
    res.status(500).json({ error: error.message });
  }
});

// UPDATE PROPERTY
router.put("/:id", authMiddleware, upload.array("images", 10), async (req, res) => {
  try {
    const user_id = req.user?.user_id ?? req.user?.id;
    const propertyId = Number(req.params.id);

    if (!user_id) {
      return res.status(401).json({ message: "Unauthorized: missing user id" });
    }

    if (!propertyId) {
      return res.status(400).json({ message: "Invalid property id" });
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
    } = req.body;
    const images = resolveImages(req);

    const result = await pool.query(
      `UPDATE properties
       SET
         title = $1,
         purpose = $2,
         property_type = $3,
         price = $4,
         city = $5,
         locality = $6,
         google_map_url = $7,
         bedrooms = $8,
         bathrooms = $9,
         area_size = $10,
         property_age = $11,
         furnishing = $12,
         facing = $13,
         availability = $14,
         price_negotiable = $15,
         description = $16,
         images = $17
       WHERE property_id = $18 AND user_id = $19
       RETURNING *`,
      [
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
        priceNegotiable === "yes" || priceNegotiable === true,
        description,
        images,
        propertyId,
        user_id,
      ]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Property not found or unauthorized" });
    }

    res.json({ message: "Property updated successfully", data: result.rows[0] });
  } catch (error) {
    console.error("UPDATE_PROPERTY ERROR:", error);
    res.status(500).json({ error: error.message });
  }
});

// DELETE PROPERTY
router.delete("/:id", authMiddleware, async (req, res) => {
  try {
    const user_id = req.user?.user_id ?? req.user?.id;
    const propertyId = Number(req.params.id);

    if (!user_id) {
      return res.status(401).json({ message: "Unauthorized: missing user id" });
    }

    if (!propertyId) {
      return res.status(400).json({ message: "Invalid property id" });
    }

    const result = await pool.query(
      `DELETE FROM properties
       WHERE property_id = $1 AND user_id = $2
       RETURNING property_id`,
      [propertyId, user_id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Property not found or unauthorized" });
    }

    res.json({ message: "Property deleted successfully", property_id: propertyId });
  } catch (error) {
    console.error("DELETE_PROPERTY ERROR:", error);
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;