const Placement = require('../models/Placement');

// Add new placement record
exports.addPlacement = async (req, res) => {
  try {
    const placement = new Placement(req.body);
    await placement.save();
    res.status(201).json({ message: 'Placement added', placement });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Get all placement records
exports.getAllPlacements = async (req, res) => {
  try {
    const records = await Placement.find().sort({ placementDate: -1 });
    res.status(200).json(records);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
