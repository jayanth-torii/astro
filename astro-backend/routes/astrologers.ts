import express from 'express';
import mongoose from 'mongoose';
import { Astrologer } from '../models/Astrologer';

const router = express.Router();

router.get('/', async (_req, res) => {
  try {
    const docs = await Astrologer.find()
      .sort({ rating: -1, reviews: -1 })
      .lean();
    res.json(docs);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
});

router.get('/:id', async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    res.status(400).json({ message: 'Invalid astrologer id' });
    return;
  }

  try {
    const doc = await Astrologer.findById(req.params.id).lean();
    if (!doc) {
      res.status(404).json({ message: 'Astrologer not found' });
      return;
    }
    res.json(doc);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
