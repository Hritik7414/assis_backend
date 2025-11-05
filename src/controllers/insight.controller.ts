import { Response } from 'express';
import { validationResult } from 'express-validator';
import Insight from '../models/Insight.model';
import Question from '../models/Question.model';
import { AuthRequest } from '../middleware/auth.middleware';

export const createInsight = async (
	req: AuthRequest,
	res: Response
): Promise<void> => {
	try {
		const errors = validationResult(req);
		if (!errors.isEmpty()) {
			res.status(400).json({ errors: errors.array() });
			return;
		}

		const { questionId, summary } = req.body;

		// Check if question exists
		const question = await Question.findById(questionId);
		if (!question) {
			res.status(404).json({ message: 'Question not found' });
			return;
		}

		// Check if insight already exists for this question
		const existingInsight = await Insight.findOne({ questionId });
		if (existingInsight) {
			res.status(400).json({ message: 'Insight already exists for this question' });
			return;
		}

		const insight = new Insight({
			questionId,
			summary,
			createdBy: req.user!._id,
		});

		await insight.save();
		await insight.populate('createdBy', 'username email');
		await insight.populate('questionId', 'title description');

		res.status(201).json({
			message: 'Insight created successfully',
			insight,
		});
	} catch (error: any) {
		if (error.code === 11000) {
			res.status(400).json({ message: 'Insight already exists for this question' });
			return;
		}
		res.status(500).json({ message: error.message || 'Server error' });
	}
};

export const getInsights = async (
	req: AuthRequest,
	res: Response
): Promise<void> => {
	try {
		const insights = await Insight.find()
			.populate('createdBy', 'username email')
			.populate('questionId', 'title description tags')
			.sort({ createdAt: -1 });

		res.json({
			insights,
			count: insights.length,
		});
	} catch (error: any) {
		res.status(500).json({ message: error.message || 'Server error' });
	}
};

