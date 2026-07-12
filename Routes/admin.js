const express = require("express");
const User = require("../models/User");
const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

const router = express.Router();

// Admin approves a vendor application.
router.patch("/vendors/:id/approve", authMiddleware, roleMiddleware("admin"), async (req, res) => {
  try {
    const vendor = await User.findById(req.params.id);

    if (!vendor) {
      return res.status(404).json({ message: "Vendor not found" });
    }

    if (vendor.role !== "vendor") {
      return res.status(400).json({ message: "User is not a vendor" });
    }

    vendor.isApproved = true;
    await vendor.save();

    res.json({
      message: "Vendor approved successfully",
      vendor: {
        id: vendor._id,
        name: vendor.name,
        email: vendor.email,
        role: vendor.role,
        bio: vendor.bio,
        categories: vendor.categories,
        serviceArea: vendor.serviceArea,
        isApproved: vendor.isApproved,
        avgRating: vendor.avgRating,
      },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;