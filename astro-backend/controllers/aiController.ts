import { Response } from 'express';
import mongoose from 'mongoose';
import { AuthRequest } from '../middleware/authMiddleware';

const IGNORED_COLLECTIONS = new Set([
  'users',
  'astrologers',
  'products',
  'transactions',
  'karmatransactions',
  'livesessions',
  'orders',
  'minutesnapshots',
  'aiinteractions',
]);

export const logAIInteraction = async (req: AuthRequest, res: Response): Promise<void> => {
  const { toolName, prompt, response } = req.body;

  try {
    if (!toolName || typeof toolName !== 'string') {
      res.status(400).json({ message: 'toolName is required' });
      return;
    }

    const db = mongoose.connection.db;
    if (!db) {
      res.status(500).json({ message: 'Database not connected' });
      return;
    }

    const collectionName = toolName.replace(/[^a-zA-Z0-9-_]/g, '').replace(/-/g, '_');
    if (!collectionName) {
      res.status(400).json({ message: 'Invalid toolName' });
      return;
    }

    const doc = {
      user: new mongoose.Types.ObjectId(req.user?._id),
      toolName,
      prompt,
      response,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    const result = await db.collection(collectionName).insertOne(doc);

    res.status(201).json({ _id: result.insertedId, ...doc });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const getUserAIInteractions = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const db = mongoose.connection.db;
    if (!db) {
      res.status(500).json({ message: 'Database not connected' });
      return;
    }

    const userId = new mongoose.Types.ObjectId(req.user?._id);
    const collections = await db.listCollections().toArray();

    const toolCollections = collections.filter(
      (c) => !IGNORED_COLLECTIONS.has(c.name.toLowerCase()) && !c.name.startsWith('system.')
    );

    let allInteractions: any[] = [];

    await Promise.all(
      toolCollections.map(async (collectionInfo) => {
        const docs = await db
          .collection(collectionInfo.name)
          .find({ user: userId })
          .toArray();

        allInteractions = allInteractions.concat(docs);
      })
    );

    allInteractions.sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );

    res.json(allInteractions);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};
