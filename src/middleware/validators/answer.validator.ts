import { body, param } from 'express-validator';

export const createAnswerValidation = [
	body('questionId')
		.notEmpty()
		.withMessage('Question ID is required')
		.isMongoId()
		.withMessage('Invalid question ID'),
	body('content')
		.trim()
		.isLength({ min: 5 })
		.withMessage('Answer must be at least 5 characters'),
];

export const getAnswersByQuestionValidation = [
	param('questionId').isMongoId().withMessage('Invalid question ID'),
];


