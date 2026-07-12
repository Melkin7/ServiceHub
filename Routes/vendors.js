const express = require("express");
const User = require("../models/User");
const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

const router = express.Router();

// Customer applies to become a vendor.
router.post("/apply", authMiddleware, async (req, res) => {
  try {
    const { bio = "", categories = [], serviceArea = "" } = req.body || {};

    const user = await User.findById(req.user.id);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    if (user.role !== "customer") {
      return res.status(400).json({ message: "Only customers can apply to become vendors" });
    }

    user.role = "vendor";
    user.bio = bio;
    user.categories = Array.isArray(categories) ? categories : [];
    user.serviceArea = serviceArea;
    user.isApproved = false;

    await user.save();

    res.status(201).json({
      message: "Vendor application submitted successfully",
      vendor: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        bio: user.bio,
        categories: user.categories,
        serviceArea: user.serviceArea,
        isApproved: user.isApproved,
        avgRating: user.avgRating,
      },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Public vendor profile.
router.get("/:id", async (req, res) => {
  try {
    const vendor = await User.findById(req.params.id).select(
      "name email role bio categories serviceArea isApproved avgRating createdAt"
    );

    if (!vendor) {
      return res.status(404).json({ message: "Vendor not found" });
    }

    if (vendor.role !== "vendor") {
      return res.status(404).json({ message: "Vendor not found" });
    }

    res.json({ vendor });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;