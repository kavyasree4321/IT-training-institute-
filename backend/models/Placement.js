const mongoose = require('mongoose');

const placementSchema = new mongoose.Schema({
  studentName: { type: String, required: true },
  course: { type: String, required: true },
  company: { type: String, required: true },
  jobTitle: { type: String, required: true },
  salaryPackage: { type: String }, // optional
  placementDate: { type: Date, default: Date.now },
  profileImage: { type: String } // optional (image link)
});

module.exports = mongoose.model('Placement', placementSchema);
