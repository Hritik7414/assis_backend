import express from 'express';
import { createQuestionValidation } from '../middleware/validators/question.validator';
import { createQuestion, getQuestions } from '../controllers/question.controller';
import { authenticate } from '../middleware/auth.middleware';

const router = express.Router();

// Routes
router.post('/', authenticate, createQuestionValidation, createQuestion);
router.get('/', authenticate, getQuestions);

export default router;

