import { body } from 'express-validator';

export const registerValidation = [
	body('username')
		.trim()
		.isLength({ min: 3 })
		.withMessage('Username must be at least 3 characters'),
	body('email').isEmail().withMessage('Please provide a valid email'),
	body('password')
		.isLength({ min: 6 })
		.withMessage('Password must be at least 6 characters'),
	body('role').optional().isIn(['member', 'manager']).withMessage('Invalid role'),
];

export const loginValidation = [
	body('email').isEmail().withMessage('Please provide a valid email'),
	body('password').notEmpty().withMessage('Password is required'),
];


