import express from 'express';
import { createInsightValidation } from '../middleware/validators/insight.validator';
import {
	createInsight,
	getInsights,
} from '../controllers/insight.controller';
import { authenticate } from '../middleware/auth.middleware';
import { authorizeManager } from '../middleware/auth.middleware';

const router = express.Router();

// Routes - All routes require manager role
router.post(
	'/',
	authenticate,
	authorizeManager,
	createInsightValidation,
	createInsight
);
router.get('/', authenticate, authorizeManager, getInsights);

export default router;

