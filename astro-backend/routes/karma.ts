import express from 'express';
import { KarmaTransaction } from '../models/KarmaTransaction';
import { protect, AuthRequest } from '../middleware/authMiddleware';

const router = express.Router();

// Only the signed-in user's own karma history is ever returned.
router.get('/', protect as any, async (req: AuthRequest, res) => {
  try {
    const docs = await KarmaTransaction.find({ user: req.user?._id })
      .sort({ date: -1, createdAt: -1 })
      .lean();
    res.json(docs);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
