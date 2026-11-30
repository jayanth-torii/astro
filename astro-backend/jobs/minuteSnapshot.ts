import mongoose from 'mongoose';
import { MinuteSnapshot } from '../models/MinuteSnapshot';

const INTERVAL_MS = 60_000;

const CORE_COLLECTIONS = new Set([
  'users',
  'astrologers',
  'products',
  'transactions',
  'karmatransactions',
  'livesessions',
  'minutesnapshots',
]);

const roundToMinute = (date: Date) => {
  const ms = date.getTime();
  return new Date(ms - (ms % INTERVAL_MS));
};

export async function recordMinuteSnapshot() {
  const db = mongoose.connection.db;
  if (!db) {
    throw new Error('Cannot record snapshot: MongoDB is not connected');
  }

  const existing = await db.listCollections().toArray();
  const collections: Record<string, number> = {};
  let totalDocuments = 0;

  for (const { name } of existing) {
    if (name.startsWith('system.')) continue;
    const count = await db.collection(name).estimatedDocumentCount();
    collections[name] = count;
    totalDocuments += count;
  }

  // Collapse the per-AI-tool collections into a single readable number.
  const aiInteractions = Object.entries(collections)
    .filter(([name]) => !CORE_COLLECTIONS.has(name.toLowerCase()))
    .reduce((sum, [, count]) => sum + count, 0);
  collections.aiInteractions = aiInteractions;

  const memory = process.memoryUsage();

  return MinuteSnapshot.findOneAndUpdate(
    { minute: roundToMinute(new Date()) },
    {
      $set: {
        collections,
        totalDocuments,
        uptimeSeconds: Math.round(process.uptime()),
        memoryMb: Math.round((memory.rss / 1024 / 1024) * 100) / 100,
      },
    },
    { upsert: true, returnDocument: 'after', setDefaultsOnInsert: true }
  );
}

/**
 * Writes a snapshot every minute. Returns a stop function used on shutdown.
 */
export function startMinuteSnapshots(): () => void {
  let inFlight = false;

  const tick = async () => {
    if (inFlight) return;
    inFlight = true;
    try {
      const snapshot = await recordMinuteSnapshot();
      console.log(
        `[snapshot] ${snapshot.minute.toISOString()} totalDocuments=${snapshot.totalDocuments}`
      );
    } catch (error: any) {
      console.error(`[snapshot] failed: ${error.message}`);
    } finally {
      inFlight = false;
    }
  };

  void tick();
  const timer = setInterval(tick, INTERVAL_MS);
  timer.unref();

  return () => clearInterval(timer);
}
