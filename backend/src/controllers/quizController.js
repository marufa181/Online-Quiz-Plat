const Quiz = require('../models/Quiz');
const Question = require('../models/Question');
const Attempt = require('../models/Attempt');
const asyncHandler = require('../utils/asyncHandler');
const ApiError = require('../utils/ApiError');
const sendSuccess = require('../utils/response');

const createQuiz = asyncHandler(async (req, res) => {
  const payload = {
    title: req.body.title,
    description: req.body.description || '',
    createdBy: req.user._id,
    timeLimitMinutes: req.body.timeLimitMinutes || 10,
    isPublished: Boolean(req.body.isPublished)
  };

  const quiz = await Quiz.create(payload);
  return sendSuccess(res, { quiz }, 'Quiz created successfully', 201);
});

const getQuizzes = asyncHandler(async (req, res) => {
  const filter = req.user.role === 'teacher'
    ? { createdBy: req.user._id }
    : { isPublished: true };

  const quizzes = await Quiz.find(filter).sort({ createdAt: -1 });
  return sendSuccess(res, { quizzes });
});

const getQuizById = asyncHandler(async (req, res) => {
  const quiz = await Quiz.findById(req.params.quizId);
  if (!quiz) {
    throw new ApiError(404, 'Quiz not found');
  }

  if (req.user.role === 'student' && !quiz.isPublished) {
    throw new ApiError(403, 'This quiz is not available');
  }

  if (req.user.role === 'teacher' && String(quiz.createdBy) !== String(req.user._id)) {
    throw new ApiError(403, 'You can only access quizzes you created');
  }

  const questions = await Question.find({ quiz: quiz._id }).sort({ createdAt: 1 });
  return sendSuccess(res, { quiz, questions });
});

const updateQuiz = asyncHandler(async (req, res) => {
  const quiz = await Quiz.findById(req.params.quizId);
  if (!quiz) {
    throw new ApiError(404, 'Quiz not found');
  }

  if (String(quiz.createdBy) !== String(req.user._id)) {
    throw new ApiError(403, 'You can only update quizzes you created');
  }

  const updatedQuiz = await Quiz.findByIdAndUpdate(
    quiz._id,
    {
      $set: {
        title: req.body.title ?? quiz.title,
        description: req.body.description ?? quiz.description,
        timeLimitMinutes: req.body.timeLimitMinutes ?? quiz.timeLimitMinutes,
        isPublished: req.body.isPublished ?? quiz.isPublished
      }
    },
    { new: true, runValidators: true }
  );

  return sendSuccess(res, { quiz: updatedQuiz }, 'Quiz updated successfully');
});

const deleteQuiz = asyncHandler(async (req, res) => {
  const quiz = await Quiz.findById(req.params.quizId);
  if (!quiz) {
    throw new ApiError(404, 'Quiz not found');
  }

  if (String(quiz.createdBy) !== String(req.user._id)) {
    throw new ApiError(403, 'You can only delete quizzes you created');
  }

  await Question.deleteMany({ quiz: quiz._id });
  await Attempt.deleteMany({ quiz: quiz._id });
  await Quiz.deleteOne({ _id: quiz._id });

  return sendSuccess(res, null, 'Quiz deleted successfully');
});

module.exports = {
  createQuiz,
  getQuizzes,
  getQuizById,
  updateQuiz,
  deleteQuiz
};
