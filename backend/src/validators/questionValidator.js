const { body, param } = require('express-validator');

const quizIdParam = [param('quizId').isMongoId().withMessage('Invalid quiz id')];
const questionIdParam = [param('questionId').isMongoId().withMessage('Invalid question id')];

const createQuestionRules = [
  body('text').notEmpty().withMessage('Question text is required'),
  body('options')
    .isArray({ min: 2 })
    .withMessage('At least two options are required'),
  body('correctOptionIndex')
    .isInt({ min: 0 })
    .withMessage('correctOptionIndex must be a valid option index'),
  body('points').optional().isInt({ min: 1 }).withMessage('points must be at least 1'),
  body('explanation').optional().isString()
];

const updateQuestionRules = [
  body('text').optional().notEmpty().withMessage('Question text cannot be empty'),
  body('options').optional().isArray({ min: 2 }),
  body('correctOptionIndex').optional().isInt({ min: 0 }),
  body('points').optional().isInt({ min: 1 }),
  body('explanation').optional().isString()
];

const submitAttemptRules = [
  param('attemptId').isMongoId().withMessage('Invalid attempt id'),
  body('answers')
    .isArray()
    .withMessage('answers must be an array'),
  body('answers.*.questionId').isMongoId().withMessage('Each answer must contain a valid questionId'),
  body('answers.*.selectedOptionIndex')
    .isInt({ min: 0 })
    .withMessage('Each answer must contain a valid selectedOptionIndex')
];

module.exports = {
  quizIdParam,
  questionIdParam,
  createQuestionRules,
  updateQuestionRules,
  submitAttemptRules
};
