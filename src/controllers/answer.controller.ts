import { Response } from 'express';
import { validationResult } from 'express-validator';
import Answer from '../models/Answer.model';
import Question from '../models/Question.model';
import { AuthRequest } from '../middleware/auth.middleware';

export const createAnswer = async (
	req: AuthRequest,
	res: Response
): Promise<void> => {
	try {
		const errors = validationResult(req);
		if (!errors.isEmpty()) {
			res.status(400).json({ errors: errors.array() });
			return;
		}

		const { questionId, content } = req.body;

		// Check if question exists
		const question = await Question.findById(questionId);
		if (!question) {
			res.status(404).json({ message: 'Question not found' });
			return;
		}

		const answer = new Answer({
			questionId,
			content,
			createdBy: req.user!._id,
		});

		await answer.save();
		await answer.populate('createdBy', 'username email');

		res.status(201).json({
			message: 'Answer created successfully',
			answer,
		});
	} catch (error: any) {
		res.status(500).json({ message: error.message || 'Server error' });
	}
};

export const getAnswersByQuestion = async (
	req: AuthRequest,
	res: Response
): Promise<void> => {
	try {
		const { questionId } = req.params;

		// Check if question exists
		const question = await Question.findById(questionId);
		if (!question) {
			res.status(404).json({ message: 'Question not found' });
			return;
		}

		const answers = await Answer.find({ questionId })
			.populate('createdBy', 'username email')
			.sort({ createdAt: -1 });

		res.json({
			answers,
			count: answers.length,
		});
	} catch (error: any) {
		res.status(500).json({ message: error.message || 'Server error' });
	}
};

