const mongoose = require('mongoose');

const batchSchema = new mongoose.Schema({
  courseName: { type: String, required: true },
  startDate: { type: Date, required: true },
  timeSlot: { type: String, enum: ['Morning', 'Evening', 'Weekend'], required: true },
  enrollmentLastDate: { type: Date, required: true },
  mode: { type: String, enum: ['Online', 'Offline', 'Hybrid'], required: true }
}, { timestamps: true });

module.exports = mongoose.model('Batch', batchSchema);
