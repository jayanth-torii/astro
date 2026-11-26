import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { Astrologer } from '../src/models/Astrologer';
import { Product } from '../src/models/Product';
import { Transaction } from '../src/models/Transaction';
import { KarmaTransaction } from '../src/models/KarmaTransaction';
import { LiveSession } from '../src/models/LiveSession';
import {
  astrologers,
  products,
  transactions,
  karmaTransactions,
  liveSessions,
} from '../src/lib/data';

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  throw new Error('Please define the MONGODB_URI environment variable inside .env');
}

async function seed() {
  try {
    await mongoose.connect(MONGODB_URI!);
    console.log('Connected to MongoDB');

    // Clear existing data
    await Astrologer.deleteMany({});
    await Product.deleteMany({});
    await Transaction.deleteMany({});
    await KarmaTransaction.deleteMany({});
    await LiveSession.deleteMany({});
    console.log('Cleared existing data');

    // Insert astrologers
    const insertedAstrologers = await Astrologer.insertMany(
      astrologers.map(({ id, ...rest }) => rest)
    );
    console.log(`Inserted ${insertedAstrologers.length} astrologers`);

    // Insert products
    const insertedProducts = await Product.insertMany(
      products.map(({ id, ...rest }) => rest)
    );
    console.log(`Inserted ${insertedProducts.length} products`);

    // Insert transactions
    const insertedTransactions = await Transaction.insertMany(
      transactions.map(({ id, ...rest }) => rest)
    );
    console.log(`Inserted ${insertedTransactions.length} transactions`);

    // Insert karma transactions
    const insertedKarma = await KarmaTransaction.insertMany(
      karmaTransactions.map(({ id, ...rest }) => rest)
    );
    console.log(`Inserted ${insertedKarma.length} karma transactions`);

    // Insert live sessions
    // For live sessions, we need to map the astrologer to the inserted MongoDB ID
    const liveSessionsToInsert = liveSessions.map((session) => {
      const { id, astrologer, ...rest } = session;
      const dbAstrologer = insertedAstrologers.find((a) => a.name === astrologer.name);
      return {
        ...rest,
        astrologer: dbAstrologer?._id,
      };
    });
    const insertedSessions = await LiveSession.insertMany(liveSessionsToInsert);
    console.log(`Inserted ${insertedSessions.length} live sessions`);

    console.log('Database seeded successfully');
  } catch (error) {
    console.error('Error seeding database:', error);
  } finally {
    await mongoose.disconnect();
    console.log('Disconnected from MongoDB');
  }
}

seed();
