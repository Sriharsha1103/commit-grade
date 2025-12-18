const mongoose = require('mongoose');

const evaluationSchema = new mongoose.Schema({
  submission: { type: mongoose.Schema.Types.ObjectId, ref: 'Submission', required: true },
  student: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  status: { type: String, enum: ['PENDING', 'PASSED', 'FAILED', 'OVERRIDDEN'], default: 'PENDING' },
  score: { type: Number, default: 0 },
  logs: { type: String }, // Compilation/Runtime logs
  overriddenBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }, // Faculty ID
  overrideReason: { type: String },
}, { timestamps: true });

module.exports = mongoose.model('Evaluation', evaluationSchema);
