import { body } from 'express-validator';

export const createInsightValidation = [
	body('questionId')
		.notEmpty()
		.withMessage('Question ID is required')
		.isMongoId()
		.withMessage('Invalid question ID'),
	body('summary')
		.trim()
		.isLength({ min: 10 })
		.withMessage('Summary must be at least 10 characters'),
];


