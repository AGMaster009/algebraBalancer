const mongoose = require('mongoose');

const problemSchema = new mongoose.Schema({
  equation: {
    type: String,
    required: true
  },
  answer: {
    type: Number,
    required: true
  },
  type: {
    type: String,
    required: true
  },
  difficulty: {
    type: String,
    enum: ['easy', 'medium', 'hard'],
    required: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Problem', problemSchema);
