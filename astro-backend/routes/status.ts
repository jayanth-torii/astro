import express from 'express';
import { MinuteSnapshot } from '../models/MinuteSnapshot';

const router = express.Router();

// Latest DB snapshots, newest first. Handy for verifying the per-minute writer.
router.get('/', async (req, res) => {
  try {
    const limit = Math.min(Number(req.query.limit) || 60, 1440);
    const snapshots = await MinuteSnapshot.find()
      .sort({ minute: -1 })
      .limit(limit)
      .lean();

    res.json({ count: snapshots.length, snapshots });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
