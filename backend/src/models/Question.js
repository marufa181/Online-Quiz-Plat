const mongoose = require('mongoose');

const questionSchema = new mongoose.Schema(
  {
    quiz: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Quiz',
      required: true,
      index: true
    },
    text: {
      type: String,
      required: true,
      trim: true
    },
    options: {
      type: [String],
      validate: {
        validator(value) {
          return Array.isArray(value) && value.length >= 2;
        },
        message: 'A question must have at least two options.'
      },
      required: true
    },
    correctOptionIndex: {
      type: Number,
      required: true,
      min: 0
    },
    points: {
      type: Number,
      default: 1,
      min: 1
    },
    explanation: {
      type: String,
      trim: true,
      default: ''
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Question', questionSchema);
