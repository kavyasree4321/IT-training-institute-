const mongoose = require('mongoose');

const CourseSchema = new mongoose.Schema({
  name: { type: String, required: true },
  duration: { type: String, required: true },
  mode: { type: String, enum: ['Online', 'Offline', 'Hybrid'], required: true },
  fees: { type: Number },
  prerequisites: { type: String },
  curriculum: { type: String },
  certification: { type: String },
  demoLink: { type: String }
}, {
  timestamps: true
});

module.exports = mongoose.model('Course', CourseSchema);
