const Quiz = require('../models/Quiz');
const Question = require('../models/Question');
const asyncHandler = require('../utils/asyncHandler');
const ApiError = require('../utils/ApiError');
const sendSuccess = require('../utils/response');

async function assertQuizOwnership(quizId, userId) {
  const quiz = await Quiz.findById(quizId);
  if (!quiz) {
    throw new ApiError(404, 'Quiz not found');
  }

  if (String(quiz.createdBy) !== String(userId)) {
    throw new ApiError(403, 'You can only manage questions for quizzes you created');
  }

  return quiz;
}

const addQuestion = asyncHandler(async (req, res) => {
  const quiz = await assertQuizOwnership(req.params.quizId, req.user._id);
  const question = await Question.create({
    quiz: quiz._id,
    text: req.body.text,
    options: req.body.options,
    correctOptionIndex: req.body.correctOptionIndex,
    points: req.body.points || 1,
    explanation: req.body.explanation || ''
  });

  await Quiz.updateOne(
    { _id: quiz._id },
    {
      $inc: { totalQuestions: 1, totalPoints: question.points }
    }
  );

  return sendSuccess(res, { question }, 'Question added successfully', 201);
});

const getQuestionsByQuiz = asyncHandler(async (req, res) => {
  const quiz = await Quiz.findById(req.params.quizId);
  if (!quiz) {
    throw new ApiError(404, 'Quiz not found');
  }

  if (req.user.role === 'student' && !quiz.isPublished) {
    throw new ApiError(403, 'This quiz is not available');
  }

  if (req.user.role === 'teacher' && String(quiz.createdBy) !== String(req.user._id)) {
    throw new ApiError(403, 'You can only view questions for quizzes you created');
  }

  const questions = await Question.find({ quiz: quiz._id }).sort({ createdAt: 1 });
  const sanitizedQuestions = req.user.role === 'student'
    ? questions.map((question) => ({
        id: question._id,
        quiz: question.quiz,
        text: question.text,
        options: question.options,
        points: question.points,
        explanation: question.explanation,
        createdAt: question.createdAt,
        updatedAt: question.updatedAt
      }))
    : questions;

  return sendSuccess(res, { questions: sanitizedQuestions });
});

const updateQuestion = asyncHandler(async (req, res) => {
  const question = await Question.findById(req.params.questionId);
  if (!question) {
    throw new ApiError(404, 'Question not found');
  }

  await assertQuizOwnership(question.quiz, req.user._id);

  const updatedQuestion = await Question.findByIdAndUpdate(
    question._id,
    {
      $set: {
        text: req.body.text ?? question.text,
        options: req.body.options ?? question.options,
        correctOptionIndex: req.body.correctOptionIndex ?? question.correctOptionIndex,
        points: req.body.points ?? question.points,
        explanation: req.body.explanation ?? question.explanation
      }
    },
    { new: true, runValidators: true }
  );

  return sendSuccess(res, { question: updatedQuestion }, 'Question updated successfully');
});

const deleteQuestion = asyncHandler(async (req, res) => {
  const question = await Question.findById(req.params.questionId);
  if (!question) {
    throw new ApiError(404, 'Question not found');
  }

  const quiz = await assertQuizOwnership(question.quiz, req.user._id);
  await Question.deleteOne({ _id: question._id });

  await Quiz.updateOne(
    { _id: quiz._id },
    {
      $inc: {
        totalQuestions: -1,
        totalPoints: -question.points
      }
    }
  );

  return sendSuccess(res, null, 'Question deleted successfully');
});

module.exports = {
  addQuestion,
  getQuestionsByQuiz,
  updateQuestion,
  deleteQuestion
};
