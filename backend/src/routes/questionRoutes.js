const express = require('express');
const questionController = require('../controllers/questionController');
const authenticate = require('../middleware/authMiddleware');
const authorizeRoles = require('../middleware/roleMiddleware');
const validateRequest = require('../middleware/validateMiddleware');
const {
  quizIdParam,
  questionIdParam,
  createQuestionRules,
  updateQuestionRules
} = require('../validators/questionValidator');

const router = express.Router({ mergeParams: true });

router.use(authenticate);

router.get('/quiz/:quizId', quizIdParam, validateRequest, questionController.getQuestionsByQuiz);
router.post(
  '/quiz/:quizId',
  authorizeRoles('teacher'),
  quizIdParam,
  createQuestionRules,
  validateRequest,
  questionController.addQuestion
);
router.put(
  '/:questionId',
  authorizeRoles('teacher'),
  questionIdParam,
  updateQuestionRules,
  validateRequest,
  questionController.updateQuestion
);
router.delete(
  '/:questionId',
  authorizeRoles('teacher'),
  questionIdParam,
  validateRequest,
  questionController.deleteQuestion
);

module.exports = router;
