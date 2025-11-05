const Enrollment = require("../models/Enrollment");

exports.createEnrollment = async (req, res) => {
  const { courseId, email } = req.body;

  try {
    // Prevent duplicate enrollment
    const exists = await Enrollment.findOne({ courseId, email });
    if (exists) {
      return res.status(400).json({ message: "Already enrolled in this course." });
    }

    const enrollment = new Enrollment({ courseId, email });
    await enrollment.save();
    res.status(201).json({ message: "Enrollment successful!" });
  } catch (err) {
    console.error("Enrollment error:", err);
    res.status(500).json({ message: "Server error" });
  }
};
