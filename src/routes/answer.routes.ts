import express from 'express';
import { createAnswerValidation } from '../middleware/validators/answer.validator';
import {
	createAnswer,
	getAnswersByQuestion,
} from '../controllers/answer.controller';
import { authenticate } from '../middleware/auth.middleware';

const router = express.Router();

// Routes
router.post('/', authenticate, createAnswerValidation, createAnswer);
router.get('/:questionId', authenticate, getAnswersByQuestion);

export default router;

