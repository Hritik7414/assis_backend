import { Response } from 'express';
import { validationResult } from 'express-validator';
import Question from '../models/Question.model';
import { AuthRequest } from '../middleware/auth.middleware';

export const createQuestion = async (
	req: AuthRequest,
	res: Response
): Promise<void> => {
	try {
		const errors = validationResult(req);
		if (!errors.isEmpty()) {
			res.status(400).json({ errors: errors.array() });
			return;
		}

		const { title, description, tags } = req.body;

		const question = new Question({
			title,
			description,
			tags: tags || [],
			createdBy: req.user!._id,
		});

		await question.save();
		await question.populate('createdBy', 'username email');

		res.status(201).json({
			message: 'Question created successfully',
			question,
		});
	} catch (error: any) {
		res.status(500).json({ message: error.message || 'Server error' });
	}
};

export const getQuestions = async (
	req: AuthRequest,
	res: Response
): Promise<void> => {
	try {
		const { search, tag } = req.query;

		let query: any = {};

		// Search by text (title, description, or tags)
		if (search) {
			query.$or = [
				{ title: { $regex: search, $options: 'i' } },
				{ description: { $regex: search, $options: 'i' } },
				{ tags: { $in: [new RegExp(search as string, 'i')] } },
			];
		}

		// Filter by tag
		if (tag) {
			query.tags = { $in: [tag] };
		}

		const questions = await Question.find(query)
			.populate('createdBy', 'username email')
			.sort({ createdAt: -1 });

		res.json({
			questions,
			count: questions.length,
		});
	} catch (error: any) {
		res.status(500).json({ message: error.message || 'Server error' });
	}
};

