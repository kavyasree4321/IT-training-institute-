const mongoose = require('mongoose');

const admissionSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, required: true },
  course: { type: String, required: true },
  mode: { type: String, enum: ['Online', 'Offline', 'Hybrid'], required: true }
}, { timestamps: true });

module.exports = mongoose.model('Admission', admissionSchema);
