const jwt = require("jsonwebtoken");

module.exports = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({ message: "No token" });
  }

  if (!authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Invalid auth header format" });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Normalize user id so older tokens with { id } still work.
    req.user = {
      ...decoded,
      user_id: decoded.user_id ?? decoded.id,
    };

    if (!req.user.user_id) {
      return res.status(401).json({ message: "Invalid token payload" });
    }

    console.log("DECODED USER:", decoded); // 🔥 debug

    next();
  } catch (err) {
    return res.status(401).json({ message: "Invalid token" });
  }
};