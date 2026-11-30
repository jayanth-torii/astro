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

const PORT = process.env.PORT || 5000;

const start = async () => {
  await connectDB();

  // Writes one document per minute for as long as this process runs.
  const stopSnapshots = startMinuteSnapshots();

  const server = app.listen(PORT, () => {
    console.log(
      `Server running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`
    );
  });

  const shutdown = async (signal: string) => {
    console.log(`${signal} received, shutting down...`);
    stopSnapshots();
    server.close();
    await mongoose.disconnect();
    process.exit(0);
  };

  process.on('SIGINT', () => void shutdown('SIGINT'));
  process.on('SIGTERM', () => void shutdown('SIGTERM'));
};

start().catch((error) => {
  console.error(`Failed to start server: ${error.message}`);
  process.exit(1);
});
