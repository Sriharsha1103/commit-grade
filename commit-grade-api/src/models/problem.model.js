const mongoose = require('mongoose');

const problemSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String },
  difficulty: { type: String, enum: ['EASY', 'MEDIUM', 'HARD'], default: 'EASY' },
  testCases: [{
    input: String,
    output: String,
    isHidden: { type: Boolean, default: true }
  }],
  assignmentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Assignment' }
}, { timestamps: true });

module.exports = mongoose.model('Problem', problemSchema);
