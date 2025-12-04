const mongoose = require('mongoose');

const regSchema = new mongoose.Schema({
  student: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  course: { type: mongoose.Schema.Types.ObjectId, ref: 'Course', required: true },
  status: { type: String, enum: ['registered','dropped'], default:'registered' }
}, { timestamps: true });

regSchema.index({ student:1, course:1 }, { unique:true });

module.exports = mongoose.model('Registration', regSchema);
