const express = require("express");
const router = express.Router();
const pool = require("../db/db");
const path = require("path");
const fs = require("fs");
const multer = require("multer");

const authMiddleware = require("../middleware/authMiddleware");
const normalizeRole = (roleValue) =>
  (roleValue || "user").toString().trim().toLowerCase();

const ensureAdmin = (req, res, next) => {
  if (normalizeRole(req.user?.role) !== "admin") {
    return res.status(403).json({ message: "Admin access required" });
  }
  return next();
};

const ensurePropertyVisibilityColumn = pool.query(`
  ALTER TABLE properties
    ADD COLUMN IF NOT EXISTS is_hidden BOOLEAN DEFAULT FALSE;
`);

ensurePropertyVisibilityColumn.catch((err) => {
  console.error("Failed to ensure property visibility column:", err);
});

const uploadsDir = path.join(__dirname, "..", "uploads", "properties");
fs.mkdirSync(uploadsDir, { recursive: true });

const fileExistsInUploads = (fileName) =>
  Boolean(fileName) && fs.existsSync(path.join(uploadsDir, fileName));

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

const resolvePublicImagePath = (value) => {
  if (!value) return null;

  const trimmedValue = String(value).trim();

  if (!trimmedValue) return null;

  if (
    trimmedValue.startsWith("http://") ||
    trimmedValue.startsWith("https://") ||
    trimmedValue.startsWith("data:")
  ) {
    try {
      const parsedUrl = new URL(trimmedValue);

      if (parsedUrl.pathname.startsWith("/uploads/properties/")) {
        const fileName = parsedUrl.pathname.slice("/uploads/properties/".length);
        return fileExistsInUploads(fileName) ? trimmedValue : null;
      }
    } catch {
      return trimmedValue;
    }

    return trimmedValue;
  }

  if (trimmedValue.startsWith("/uploads/properties/")) {
    const fileName = trimmedValue.slice("/uploads/properties/".length);
    return fileExistsInUploads(fileName) ? trimmedValue : null;
  }

  if (trimmedValue.startsWith("/")) {
    const fileName = trimmedValue.slice(1);
    return fileExistsInUploads(fileName) ? `/uploads/properties/${fileName}` : null;
  }

  return fileExistsInUploads(trimmedValue)
    ? `/uploads/properties/${trimmedValue}`
    : null;
};

const resolveImages = (req) => {
  const uploadedImages = (req.files || []).map((file) => buildImageUrl(req, file.filename));
  const existingImages = parseJsonArray(req.body.existingImages).filter(Boolean);

  return [...existingImages, ...uploadedImages];
};

const normalizePropertyRow = (row) => {
  if (!row) return row;

  const images = parseJsonArray(row.images)
    .map(resolvePublicImagePath)
    .filter(Boolean);

  const image = resolvePublicImagePath(row.image) || images[0] || null;

  return {
    ...row,
    images,
    image,
  };
};

// GET ALL PUBLIC PROPERTIES
router.get("/", async (req, res) => {
  try {
    const { location, propertyType, bedrooms, minPrice, maxPrice, purpose } = req.query;

    let query = `SELECT * FROM properties WHERE COALESCE(is_hidden, FALSE) = FALSE`;
    const params = [];

    if (location) {
      params.push(`%${location}%`);
      query += ` AND (city ILIKE $${params.length} OR locality ILIKE $${params.length} OR title ILIKE $${params.length})`;
    }

    if (propertyType) {
      params.push(propertyType);
      query += ` AND property_type = $${params.length}`;
    }

    if (bedrooms) {
      if (bedrooms === "5") {
        query += ` AND bedrooms >= 5`;
      } else {
        params.push(bedrooms);
        query += ` AND bedrooms = $${params.length}`;
      }
    }

    if (minPrice) {
      params.push(minPrice);
      query += ` AND price >= $${params.length}`;
    }

    if (maxPrice) {
      params.push(maxPrice);
      query += ` AND price <= $${params.length}`;
    }

    if (purpose) {
      params.push(purpose);
      query += ` AND LOWER(purpose) = LOWER($${params.length})`;
    }

    query += ` ORDER BY created_at DESC`;

    const limit = Number(req.query.limit);
    if (limit && Number.isFinite(limit) && limit > 0) {
      params.push(limit);
      query += ` LIMIT $${params.length}`;
    }

    const result = await pool.query(query, params);
    res.json({ properties: result.rows.map(normalizePropertyRow) });
  } catch (error) {
    console.error("GET_PROPERTIES ERROR:", error);
    res.status(500).json({ error: error.message });
  }
});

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

    res.json({ properties: result.rows.map(normalizePropertyRow) });
  } catch (error) {
    console.error("GET_MY_PROPERTIES ERROR:", error);
    res.status(500).json({ error: error.message });
  }
});

// GET ALL PROPERTIES (ADMIN ONLY)
router.get("/admin/all", authMiddleware, ensureAdmin, async (_, res) => {
  try {
    const result = await pool.query(
      `SELECT
         p.*,
         u.full_name AS owner_name,
         u.email AS owner_email
       FROM properties p
       LEFT JOIN users u ON u.user_id = p.user_id
       ORDER BY p.created_at DESC NULLS LAST, p.property_id DESC`
    );

    return res.json({ properties: result.rows.map(normalizePropertyRow) });
  } catch (error) {
    console.error("ADMIN_GET_PROPERTIES ERROR:", error);
    return res.status(500).json({ error: error.message });
  }
});

// GET RECENT PROPERTIES (ADMIN ONLY)
router.get("/admin/recent", authMiddleware, ensureAdmin, async (req, res) => {
  try {
    const requestedLimit = Number(req.query.limit);
    const limit = Number.isFinite(requestedLimit) && requestedLimit > 0
      ? Math.min(requestedLimit, 50)
      : 10;

    const result = await pool.query(
      `SELECT
         p.property_id,
         p.title,
         p.purpose,
         p.price,
         p.availability,
         p.is_hidden,
         p.created_at
       FROM properties p
       ORDER BY p.created_at DESC NULLS LAST, p.property_id DESC
       LIMIT $1`,
      [limit]
    );

    return res.json({ properties: result.rows.map(normalizePropertyRow) });
  } catch (error) {
    console.error("ADMIN_GET_RECENT_PROPERTIES ERROR:", error);
    return res.status(500).json({ error: error.message });
  }
});

// GET DASHBOARD STATS (ADMIN ONLY)
router.get("/admin/stats", authMiddleware, ensureAdmin, async (_, res) => {
  try {
    const [usersCountResult, propertiesCountResult, soldCountResult, activeCountResult] = await Promise.all([
      pool.query("SELECT COUNT(*)::INT AS total_users FROM users"),
      pool.query("SELECT COUNT(*)::INT AS total_properties FROM properties"),
      pool.query(
        `SELECT COUNT(*)::INT AS sold_properties
         FROM properties
         WHERE LOWER(COALESCE(availability, '')) = 'sold'`
      ),
      pool.query(
        `SELECT COUNT(*)::INT AS active_listings
         FROM properties
         WHERE COALESCE(is_hidden, FALSE) = FALSE
           AND LOWER(COALESCE(availability, 'active')) <> 'sold'`
      ),
    ]);

    return res.json({
      stats: {
        total_users: usersCountResult.rows[0]?.total_users || 0,
        total_properties: propertiesCountResult.rows[0]?.total_properties || 0,
        active_listings: activeCountResult.rows[0]?.active_listings || 0,
        sold_properties: soldCountResult.rows[0]?.sold_properties || 0,
      },
    });
  } catch (error) {
    console.error("ADMIN_DASHBOARD_STATS ERROR:", error);
    return res.status(500).json({ error: error.message });
  }
});

// TOGGLE PROPERTY VISIBILITY (ADMIN ONLY)
router.patch("/admin/:id/visibility", authMiddleware, ensureAdmin, async (req, res) => {
  try {
    const propertyId = Number(req.params.id);

    if (!propertyId) {
      return res.status(400).json({ message: "Invalid property id" });
    }

    const result = await pool.query(
      `UPDATE properties
       SET is_hidden = NOT COALESCE(is_hidden, FALSE)
       WHERE property_id = $1
       RETURNING property_id, is_hidden`,
      [propertyId]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Property not found" });
    }

    return res.json({
      message: "Property visibility updated",
      property: result.rows[0],
    });
  } catch (error) {
    console.error("ADMIN_TOGGLE_VISIBILITY ERROR:", error);
    return res.status(500).json({ error: error.message });
  }
});

// DELETE PROPERTY (ADMIN ONLY)
router.delete("/admin/:id", authMiddleware, ensureAdmin, async (req, res) => {
  try {
    const propertyId = Number(req.params.id);

    if (!propertyId) {
      return res.status(400).json({ message: "Invalid property id" });
    }

    const result = await pool.query(
      `DELETE FROM properties
       WHERE property_id = $1
       RETURNING property_id`,
      [propertyId]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Property not found" });
    }

    return res.json({ message: "Property deleted successfully", property_id: propertyId });
  } catch (error) {
    console.error("ADMIN_DELETE_PROPERTY ERROR:", error);
    return res.status(500).json({ error: error.message });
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

// GET SINGLE PROPERTY WITH OWNER DETAILS (MUST BE LAST)
router.get("/:id", async (req, res) => {
  try {
    const propertyId = Number(req.params.id);

    if (!propertyId) {
      return res.status(400).json({ message: "Invalid property id" });
    }

    const result = await pool.query(
      `SELECT
         p.*,
         u.full_name AS owner_name,
         u.email AS owner_email,
         u.phone AS owner_phone,
         u.avatar AS owner_avatar
       FROM properties p
       LEFT JOIN users u ON u.user_id = p.user_id
       WHERE p.property_id = $1 AND COALESCE(p.is_hidden, FALSE) = FALSE`,
      [propertyId]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Property not found" });
    }

    res.json({ property: normalizePropertyRow(result.rows[0]) });
  } catch (error) {
    console.error("GET_PROPERTY_ERROR:", error);
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;