const Quiz = require('../models/Quiz');
const Question = require('../models/Question');
const Attempt = require('../models/Attempt');
const asyncHandler = require('../utils/asyncHandler');
const ApiError = require('../utils/ApiError');
const sendSuccess = require('../utils/response');

const startAttempt = asyncHandler(async (req, res) => {
  const quiz = await Quiz.findById(req.params.quizId);
  if (!quiz) {
    throw new ApiError(404, 'Quiz not found');
  }

  if (!quiz.isPublished) {
    throw new ApiError(403, 'This quiz is not available');
  }

  const existingActiveAttempt = await Attempt.findOne({
    student: req.user._id,
    quiz: quiz._id,
    status: 'in-progress'
  });

  if (existingActiveAttempt) {
    return sendSuccess(res, { attempt: existingActiveAttempt }, 'Attempt already started');
  }

  const attempt = await Attempt.create({
    student: req.user._id,
    quiz: quiz._id,
    startedAt: new Date(),
    status: 'in-progress'
  });

  const questions = await Question.find({ quiz: quiz._id }).sort({ createdAt: 1 });

  return sendSuccess(res, {
    attempt,
    quiz: {
      id: quiz._id,
      title: quiz.title,
      description: quiz.description,
      timeLimitMinutes: quiz.timeLimitMinutes
    },
    questions: questions.map((question) => ({
      id: question._id,
      text: question.text,
      options: question.options,
      points: question.points
    }))
  }, 'Attempt started successfully', 201);
});

const submitAttempt = asyncHandler(async (req, res) => {
  const attempt = await Attempt.findById(req.params.attemptId);
  if (!attempt) {
    throw new ApiError(404, 'Attempt not found');
  }

  if (String(attempt.student) !== String(req.user._id)) {
    throw new ApiError(403, 'You can only submit your own attempt');
  }

  if (attempt.status !== 'in-progress') {
    throw new ApiError(400, 'This attempt has already been submitted');
  }

  const quiz = await Quiz.findById(attempt.quiz);
  if (!quiz) {
    throw new ApiError(404, 'Quiz not found');
  }

  const questions = await Question.find({ quiz: quiz._id });
  const questionMap = new Map(questions.map((question) => [String(question._id), question]));
  const startedAt = new Date(attempt.startedAt).getTime();
  const now = Date.now();
  const timeTakenSeconds = Math.max(0, Math.floor((now - startedAt) / 1000));
  const maxAllowedSeconds = quiz.timeLimitMinutes * 60;

  if (timeTakenSeconds > maxAllowedSeconds) {
    attempt.status = 'expired';
    attempt.submittedAt = new Date();
    attempt.timeTakenSeconds = timeTakenSeconds;
    await attempt.save();

    throw new ApiError(400, 'Time limit expired. The attempt has been marked as expired.');
  }

  const answers = (req.body.answers || []).map((answer) => {
    const question = questionMap.get(String(answer.questionId));
    if (!question) {
      return null;
    }

    const isCorrect = Number(answer.selectedOptionIndex) === Number(question.correctOptionIndex);
    return {
      question: question._id,
      selectedOptionIndex: Number(answer.selectedOptionIndex),
      isCorrect,
      pointsAwarded: isCorrect ? Number(question.points) : 0
    };
  }).filter(Boolean);

  const score = answers.reduce((total, answer) => total + answer.pointsAwarded, 0);
  const maxScore = questions.reduce((total, question) => total + Number(question.points), 0);

  attempt.answers = answers;
  attempt.score = score;
  attempt.maxScore = maxScore;
  attempt.status = 'submitted';
  attempt.submittedAt = new Date();
  attempt.timeTakenSeconds = timeTakenSeconds;

  await attempt.save();

  return sendSuccess(res, {
    attempt: {
      id: attempt._id,
      quiz: attempt.quiz,
      student: attempt.student,
      score: attempt.score,
      maxScore: attempt.maxScore,
      status: attempt.status,
      submittedAt: attempt.submittedAt,
      timeTakenSeconds: attempt.timeTakenSeconds,
      answers: attempt.answers
    }
  }, 'Attempt submitted successfully');
});

const getAttemptById = asyncHandler(async (req, res) => {
  const attempt = await Attempt.findById(req.params.attemptId)
    .populate('quiz', 'title description timeLimitMinutes createdBy')
    .populate('student', 'name email role');

  if (!attempt) {
    throw new ApiError(404, 'Attempt not found');
  }

  const isOwner = String(attempt.student._id) === String(req.user._id);
  const isQuizOwner = String(attempt.quiz.createdBy) === String(req.user._id);

  if (!isOwner && !isQuizOwner && req.user.role !== 'teacher') {
    throw new ApiError(403, 'You do not have permission to view this attempt');
  }

  return sendSuccess(res, { attempt });
});

module.exports = {
  startAttempt,
  submitAttempt,
  getAttemptById
};
