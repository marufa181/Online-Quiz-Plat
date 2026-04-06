const express = require('express');
const { param } = require('express-validator');
const attemptController = require('../controllers/attemptController');
const authenticate = require('../middleware/authMiddleware');
const authorizeRoles = require('../middleware/roleMiddleware');
const validateRequest = require('../middleware/validateMiddleware');
const { submitAttemptRules } = require('../validators/questionValidator');

const router = express.Router();

router.use(authenticate);
router.use(authorizeRoles('student', 'teacher'));

router.post('/:quizId/start', [param('quizId').isMongoId().withMessage('Invalid quiz id')], validateRequest, attemptController.startAttempt);
router.post('/:attemptId/submit', submitAttemptRules, validateRequest, attemptController.submitAttempt);
router.get('/:attemptId', [param('attemptId').isMongoId().withMessage('Invalid attempt id')], validateRequest, attemptController.getAttemptById);

module.exports = router;
