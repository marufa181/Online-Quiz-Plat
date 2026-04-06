const express = require('express');
const { param } = require('express-validator');
const resultController = require('../controllers/resultController');
const authenticate = require('../middleware/authMiddleware');
const authorizeRoles = require('../middleware/roleMiddleware');
const validateRequest = require('../middleware/validateMiddleware');

const router = express.Router();

router.use(authenticate);

router.get('/history', authorizeRoles('student'), resultController.getMyHistory);
router.get(
  '/quiz/:quizId',
  authorizeRoles('teacher'),
  [param('quizId').isMongoId().withMessage('Invalid quiz id')],
  validateRequest,
  resultController.getQuizResults
);
router.get(
  '/:attemptId',
  [param('attemptId').isMongoId().withMessage('Invalid attempt id')],
  validateRequest,
  resultController.getResultSummary
);

module.exports = router;
