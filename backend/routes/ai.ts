import express from 'express';
import { logAIInteraction, getUserAIInteractions } from '../controllers/aiController';
import { protect } from '../middleware/authMiddleware';

const router = express.Router();

router.route('/').post(protect as any, logAIInteraction).get(protect as any, getUserAIInteractions);

export default router;
