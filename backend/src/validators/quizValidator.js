const { body, param } = require('express-validator');

const quizIdParam = [param('quizId').isMongoId().withMessage('Invalid quiz id')];

const createQuizRules = [
  body('title').notEmpty().withMessage('Title is required'),
  body('description').optional().isString(),
  body('timeLimitMinutes')
    .optional()
    .isInt({ min: 1 })
    .withMessage('timeLimitMinutes must be at least 1'),
  body('isPublished').optional().isBoolean()
];

const updateQuizRules = [
  body('title').optional().notEmpty().withMessage('Title cannot be empty'),
  body('description').optional().isString(),
  body('timeLimitMinutes').optional().isInt({ min: 1 }),
  body('isPublished').optional().isBoolean()
];

module.exports = {
  quizIdParam,
  createQuizRules,
  updateQuizRules
};
