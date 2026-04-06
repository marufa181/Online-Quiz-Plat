const Attempt = require('../models/Attempt');
const Quiz = require('../models/Quiz');
const asyncHandler = require('../utils/asyncHandler');
const ApiError = require('../utils/ApiError');
const sendSuccess = require('../utils/response');

const getMyHistory = asyncHandler(async (req, res) => {
  const attempts = await Attempt.find({ student: req.user._id })
    .populate('quiz', 'title timeLimitMinutes isPublished')
    .sort({ createdAt: -1 });

  return sendSuccess(res, { attempts });
});

const getResultSummary = asyncHandler(async (req, res) => {
  const attempt = await Attempt.findById(req.params.attemptId)
    .populate('quiz', 'title createdBy')
    .populate('student', 'name email role');

  if (!attempt) {
    throw new ApiError(404, 'Result not found');
  }

  const isOwner = String(attempt.student._id) === String(req.user._id);
  const isTeacherOfQuiz = String(attempt.quiz.createdBy) === String(req.user._id);

  if (!isOwner && !isTeacherOfQuiz && req.user.role !== 'teacher') {
    throw new ApiError(403, 'You do not have permission to view this result');
  }

  return sendSuccess(res, { attempt });
});

const getQuizResults = asyncHandler(async (req, res) => {
  const quiz = await Quiz.findById(req.params.quizId);
  if (!quiz) {
    throw new ApiError(404, 'Quiz not found');
  }

  if (String(quiz.createdBy) !== String(req.user._id)) {
    throw new ApiError(403, 'You can only view results for quizzes you created');
  }

  const attempts = await Attempt.find({ quiz: quiz._id })
    .populate('student', 'name email')
    .sort({ score: -1, submittedAt: -1 });

  const totalAttempts = attempts.length;
  const averageScore = totalAttempts
    ? attempts.reduce((sum, attempt) => sum + attempt.score, 0) / totalAttempts
    : 0;

  return sendSuccess(res, {
    quiz: {
      id: quiz._id,
      title: quiz.title
    },
    summary: {
      totalAttempts,
      averageScore
    },
    attempts
  });
});

module.exports = {
  getMyHistory,
  getResultSummary,
  getQuizResults
};
