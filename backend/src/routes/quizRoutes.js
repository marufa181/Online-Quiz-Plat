const express = require('express');
const quizController = require('../controllers/quizController');
const authenticate = require('../middleware/authMiddleware');
const authorizeRoles = require('../middleware/roleMiddleware');
const validateRequest = require('../middleware/validateMiddleware');
const { quizIdParam, createQuizRules, updateQuizRules } = require('../validators/quizValidator');

const router = express.Router();

router.use(authenticate);

router.get('/', quizController.getQuizzes);
router.post('/', authorizeRoles('teacher'), createQuizRules, validateRequest, quizController.createQuiz);
router.get('/:quizId', quizIdParam, validateRequest, quizController.getQuizById);
router.put('/:quizId', authorizeRoles('teacher'), quizIdParam, updateQuizRules, validateRequest, quizController.updateQuiz);
router.delete('/:quizId', authorizeRoles('teacher'), quizIdParam, validateRequest, quizController.deleteQuiz);

module.exports = router;
