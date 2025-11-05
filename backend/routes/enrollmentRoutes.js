const express = require("express");
const router = express.Router();
const Enrollment = require("../models/Enrollment"); // ✅ FIXED: import the model

// POST /enrollments/
router.post("/", async (req, res) => {
  const { courseId, email } = req.body;

  try {
    const exists = await Enrollment.findOne({ courseId, email });
    if (exists) return res.status(400).json({ message: "Already enrolled" });

    const enrollment = new Enrollment({ courseId, email });
    await enrollment.save();
    res.status(201).json({ message: "Enrolled successfully" });
  } catch (error) {
    console.error("Enrollment error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
