const jwt = require("jsonwebtoken");
const User = require("../models/User");

// ======================
// AUTH / PROTECT MIDDLEWARE
// ======================
const protect = async (req, res, next) => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    try {
      // Extract token
      token = req.headers.authorization.split(" ")[1];

      // Verify token
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // Get user from DB
      const user = await User.findById(decoded.user.id).select("-password");

      // If user does not exist (deleted from DB)
      if (!user) {
        return res.status(401).json({
          message: "User no longer exists",
        });
      }

      // Attach user to request
      req.user = user;

      next();
    } catch (error) {
      console.error("Token verification failed:", error.message);
      return res.status(401).json({
        message: "Not authorized, token failed",
      });
    }
  } else {
    return res.status(401).json({
      message: "Not authorized, no token",
    });
  }
};

// ======================
// ADMIN MIDDLEWARE
// ======================
const admin = (req, res, next) => {
  // Safety check
  if (!req.user) {
    return res.status(401).json({
      message: "User not found",
    });
  }

  // Role check
  if (req.user.role === "admin") {
    next();
  } else {
    return res.status(403).json({
      message: "Not authorized as Admin",
    });
  }
};

module.exports = { protect, admin };
