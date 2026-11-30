import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import connectDB from './config/db';
import { startMinuteSnapshots } from './jobs/minuteSnapshot';

import authRoutes from './routes/auth';
import aiRoutes from './routes/ai';
import walletRoutes from './routes/wallet';
import shopRoutes from './routes/shop';
import statusRoutes from './routes/status';
import astrologerRoutes from './routes/astrologers';
import productRoutes from './routes/products';
import liveSessionRoutes from './routes/liveSessions';
import karmaRoutes from './routes/karma';

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/ai', aiRoutes);
app.use('/api/wallet', walletRoutes);
app.use('/api/shop', shopRoutes);
app.use('/api/status', statusRoutes);
app.use('/api/astrologers', astrologerRoutes);
app.use('/api/products', productRoutes);
app.use('/api/live-sessions', liveSessionRoutes);
app.use('/api/karma', karmaRoutes);

app.get('/', (req, res) => {
  res.send('Astrology API is running...');
});

// Always answers 200 so the platform health check reflects process liveness;
// the body says whether the database is actually up.
app.get(['/health', '/api/health'], (req, res) => {
  const readyState = mongoose.connection.readyState;
  res.status(200).json({
    ok: true,
    db: readyState === 1 ? 'connected' : 'disconnected',
    uptimeSeconds: Math.round(process.uptime()),
  });
});

const PORT = process.env.PORT || 5000;
const RETRY_DELAY_MS = 10_000;

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

let stopSnapshots: (() => void) | undefined;

const server = app.listen(PORT, () => {
  console.log(
    `Server running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`
  );
});

// Keep retrying instead of exiting: a database hiccup should not take the whole
// API down, and the platform would otherwise restart-loop the service.
const connectWithRetry = async () => {
  for (let attempt = 1; ; attempt++) {
    try {
      await connectDB();
      // Writes one document per minute for as long as this process runs.
      stopSnapshots = startMinuteSnapshots();
      return;
    } catch (error: any) {
      console.error(
        `MongoDB unavailable (attempt ${attempt}): ${error.message}. Retrying in ${RETRY_DELAY_MS / 1000}s.`
      );
      await sleep(RETRY_DELAY_MS);
    }
  }
};

void connectWithRetry();

const shutdown = async (signal: string) => {
  console.log(`${signal} received, shutting down...`);
  stopSnapshots?.();
  server.close();
  await mongoose.disconnect();
  process.exit(0);
};

process.on('SIGINT', () => void shutdown('SIGINT'));
process.on('SIGTERM', () => void shutdown('SIGTERM'));
