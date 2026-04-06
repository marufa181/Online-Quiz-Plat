const mongoose = require('mongoose');

const attemptAnswerSchema = new mongoose.Schema(
  {
    question: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Question',
      required: true
    },
    selectedOptionIndex: {
      type: Number,
      required: true
    },
    isCorrect: {
      type: Boolean,
      default: false
    },
    pointsAwarded: {
      type: Number,
      default: 0
    }
  },
  { _id: false }
);

const attemptSchema = new mongoose.Schema(
  {
    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true
    },
    quiz: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Quiz',
      required: true,
      index: true
    },
    answers: {
      type: [attemptAnswerSchema],
      default: []
    },
    score: {
      type: Number,
      default: 0
    },
    maxScore: {
      type: Number,
      default: 0
    },
    startedAt: {
      type: Date,
      default: Date.now
    },
    submittedAt: {
      type: Date
    },
    status: {
      type: String,
      enum: ['in-progress', 'submitted', 'expired'],
      default: 'in-progress'
    },
    timeTakenSeconds: {
      type: Number,
      default: 0
    }
  },
  { timestamps: true }
);

attemptSchema.index({ student: 1, quiz: 1, createdAt: -1 });

module.exports = mongoose.model('Attempt', attemptSchema);
