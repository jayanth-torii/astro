import { Response } from 'express';
import mongoose from 'mongoose';
import { AuthRequest } from '../middleware/authMiddleware';

export const logAIInteraction = async (req: AuthRequest, res: Response): Promise<void> => {
  const { toolName, prompt, response } = req.body;

  try {
    const collectionName = toolName.replace(/-/g, '_'); // e.g. face-reading -> face_reading
    
    const doc = {
      user: new mongoose.Types.ObjectId(req.user?._id),
      toolName,
      prompt,
      response,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    const result = await mongoose.connection.db.collection(collectionName).insertOne(doc);

    res.status(201).json({ _id: result.insertedId, ...doc });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const getUserAIInteractions = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const userId = new mongoose.Types.ObjectId(req.user?._id);
    const collections = await mongoose.connection.db.listCollections().toArray();
    
    // Tools that we are storing interactions for
    // Filter out standard collections like 'users', 'system.indexes', etc.
    const ignoredCollections = ['users', 'aiinteractions']; // aiinteractions is the old one
    const toolCollections = collections.filter(c => !ignoredCollections.includes(c.name) && !c.name.startsWith('system.'));

    let allInteractions: any[] = [];

    // Query all tool collections concurrently
    await Promise.all(toolCollections.map(async (collectionInfo) => {
      const docs = await mongoose.connection.db
        .collection(collectionInfo.name)
        .find({ user: userId })
        .toArray();
        
      allInteractions = allInteractions.concat(docs);
    }));

    // Sort by createdAt descending
    allInteractions.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());

    res.json(allInteractions);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};
