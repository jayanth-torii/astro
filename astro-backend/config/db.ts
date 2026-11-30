import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

const DEFAULT_URI = 'mongodb://127.0.0.1:27017/astro';

/**
 * Connects to MongoDB using MONGODB_URI.
 * The URI must include the database name (e.g. .../astro?retryWrites=true).
 */
const connectDB = async () => {
  const uri = process.env.MONGODB_URI || DEFAULT_URI;

  if (!process.env.MONGODB_URI) {
    console.warn('MONGODB_URI is not set, falling back to a local MongoDB instance.');
  }

  try {
    const conn = await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 10_000,
    });
    console.log(
      `MongoDB Connected: ${conn.connection.host}/${conn.connection.name}`
    );
    return conn;
  } catch (error: any) {
    console.error(`MongoDB connection error: ${error.message}`);
    throw error;
  }
};

export default connectDB;
