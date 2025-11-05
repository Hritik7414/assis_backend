import { Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import { validationResult } from 'express-validator';
import User from '../models/User.model';
import { AuthRequest } from '../middleware/auth.middleware';
import { Types } from 'mongoose';

const generateToken = (userId: string): string => {
	return jwt.sign({ userId }, process.env.JWT_SECRET || 'fallback-secret', {
		expiresIn: '7d',
	});
};

export const register = async (req: Request, res: Response): Promise<void> => {
	try {
		const errors = validationResult(req);
		if (!errors.isEmpty()) {
			res.status(400).json({ errors: errors.array() });
			return;
		}

		const { username, email, password, role } = req.body;

		// Check if user already exists
		const existingUser = await User.findOne({
			$or: [{ email }, { username }],
		});

		if (existingUser) {
			res.status(400).json({ message: 'User already exists' });
			return;
		}

		// Create new user
		const user = new User({
			username,
			email,
			password,
			role: role || 'member',
		});

		await user.save();

		const token = generateToken((user._id as Types.ObjectId).toString());

		res.status(201).json({
			message: 'User registered successfully',
			token,
			user: {
				id: user._id,
				username: user.username,
				email: user.email,
				role: user.role,
			},
		});
	} catch (error: any) {
		res.status(500).json({ message: error.message || 'Server error' });
	}
};

export const login = async (req: Request, res: Response): Promise<void> => {
	try {
		const errors = validationResult(req);
		if (!errors.isEmpty()) {
			res.status(400).json({ errors: errors.array() });
			return;
		}

		const { email, password } = req.body;

		// Find user by email
		const user = await User.findOne({ email });

		if (!user) {
			res.status(401).json({ message: 'Invalid credentials' });
			return;
		}

		// Check password
		const isPasswordValid = await user.comparePassword(password);

		if (!isPasswordValid) {
			res.status(401).json({ message: 'Invalid credentials' });
			return;
		}

		const token = generateToken((user._id as Types.ObjectId).toString());

		res.json({
			message: 'Login successful',
			token,
			user: {
				id: user._id,
				username: user.username,
				email: user.email,
				role: user.role,
			},
		});
	} catch (error: any) {
		res.status(500).json({ message: error.message || 'Server error' });
	}
};

export const getCurrentUser = async (
	req: AuthRequest,
	res: Response
): Promise<void> => {
	try {
		if (!req.user) {
			res.status(401).json({ message: 'User not authenticated' });
			return;
		}

		res.json({
			user: {
				id: req.user._id,
				username: req.user.username,
				email: req.user.email,
				role: req.user.role,
			},
		});
	} catch (error: any) {
		res.status(500).json({ message: error.message || 'Server error' });
	}
};

