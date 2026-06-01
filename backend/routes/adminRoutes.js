const express = require("express");
const User = require("../models/User");
const { protect, admin } = require("../middleware/authMiddleware");

const router = express.Router();

// ======================
// GET ALL USERS
// ======================
router.get("/", protect, admin, async (req, res) => {
  const users = await User.find({
    _id: { $ne: req.user._id }, // exclude logged-in admin
  });

  res.json(users);
});

// ======================
// CREATE USER
// ======================
router.post("/", protect, admin, async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: "Missing fields" });
    }

    const exists = await User.findOne({ email });

    if (exists) {
      return res.status(400).json({ message: "User already exists" });
    }

    const user = await User.create({
      name,
      email,
      password,
      role: role || "customer",
    });

    res.status(201).json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ======================
// UPDATE USER
// ======================
router.put("/:id", protect, admin, async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // ==============================
    // 🔥 SAFETY CHECK (ADD HERE)
    // ==============================
    if (user.role === "admin" && req.body.role === "customer") {
      const adminCount = await User.countDocuments({ role: "admin" });

      if (adminCount <= 1) {
        return res.status(400).json({
          message: "Cannot demote the last admin user",
        });
      }
    }

    // update fields
    user.name = req.body.name ?? user.name;
    user.email = req.body.email ?? user.email;
    user.role = req.body.role ?? user.role;

    const updatedUser = await user.save();

    res.json({
      message: "User updated successfully",
      user: updatedUser,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ======================
// DELETE USER (🔥 SAFE VERSION)
// ======================
router.delete("/:id", protect, admin, async (req, res) => {
  const user = await User.findById(req.params.id);

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  // 🔥 BLOCK LAST ADMIN DELETE
  if (user.role === "admin") {
    const adminCount = await User.countDocuments({ role: "admin" });

    if (adminCount <= 1) {
      return res.status(400).json({
        message: "Cannot delete last admin user",
      });
    }
  }

  await user.deleteOne();

  res.json({ message: "User deleted successfully" });
});

module.exports = router;
