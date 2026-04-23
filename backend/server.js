const express = require("express");
const cors = require("cors");
const path = require("path");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({ origin: "http://localhost:5173" })); // Vite default port
app.use(express.json());
app.use((req, res, next) => {
  console.log(`📡 [${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
});
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

app.use("/api", require("./routes/contact"));

// Routes
app.use("/api/auth", require("./routes/auth"));

const propertyRoutes = require("./routes/property");
const favoritesRoutes = require("./routes/favorites");

// USE ROUTE
app.use("/api/property", propertyRoutes);
app.use("/api/favorites", favoritesRoutes);

// Health check
app.get("/", (req, res) => res.send("🏠 Real Estate API is running"));

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});