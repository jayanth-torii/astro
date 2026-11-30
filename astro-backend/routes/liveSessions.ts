import express from 'express';
import { LiveSession } from '../models/LiveSession';

const router = express.Router();

router.get('/', async (_req, res) => {
  try {
    const docs = await LiveSession.find()
      .sort({ status: 1, startTime: 1 })
      .populate('astrologer')
      .lean();
    res.json(docs);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
