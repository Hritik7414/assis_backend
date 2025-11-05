import { body } from 'express-validator';

export const createQuestionValidation = [
	body('title')
		.trim()
		.isLength({ min: 5 })
		.withMessage('Title must be at least 5 characters'),
	body('description')
		.trim()
		.isLength({ min: 10 })
		.withMessage('Description must be at least 10 characters'),
	body('tags').optional().isArray().withMessage('Tags must be an array'),
];


