import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { Astrologer } from '../models/Astrologer';
import { Product } from '../models/Product';
import { Transaction } from '../models/Transaction';
import { KarmaTransaction } from '../models/KarmaTransaction';
import { LiveSession } from '../models/LiveSession';
import { User } from '../models/User';
import {
  astrologers,
  products,
  transactions,
  karmaTransactions,
  liveSessions,
} from '../seed-data';

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  throw new Error('Please define the MONGODB_URI environment variable inside .env');
}

const demoUsers = [
  { name: 'Demo User', email: 'demo@astro.app', password: 'password123', role: 'user' as const },
  { name: 'Demo Admin', email: 'admin@astro.app', password: 'admin123', role: 'admin' as const },
];

async function seed() {
  try {
    await mongoose.connect(MONGODB_URI!, { serverSelectionTimeoutMS: 15_000 });
    console.log(`Connected to MongoDB: ${mongoose.connection.name}`);

    // Upsert demo users instead of deleting them, so real accounts survive re-seeds.
    for (const demo of demoUsers) {
      const existing = await User.findOne({ email: demo.email });
      if (existing) {
        console.log(`User already exists: ${demo.email}`);
      } else {
        await User.create({ ...demo, walletBalance: 500, karmaPoints: 100 });
        console.log(`Created user: ${demo.email}`);
      }
    }

    const demoUser = await User.findOne({ email: demoUsers[0].email });

    // Replace the catalog/demo data.
    await Promise.all([
      Astrologer.deleteMany({}),
      Product.deleteMany({}),
      Transaction.deleteMany({}),
      KarmaTransaction.deleteMany({}),
      LiveSession.deleteMany({}),
    ]);
    console.log('Cleared existing catalog data');

    const insertedAstrologers = await Astrologer.insertMany(
      astrologers.map(({ id, ...rest }) => rest)
    );
    console.log(`Inserted ${insertedAstrologers.length} astrologers`);

    const insertedProducts = await Product.insertMany(
      products.map(({ id, ...rest }) => rest)
    );
    console.log(`Inserted ${insertedProducts.length} products`);

    const insertedTransactions = await Transaction.insertMany(
      transactions.map(({ id, ...rest }) => rest)
    );
    console.log(`Inserted ${insertedTransactions.length} transactions`);

    const insertedKarma = await KarmaTransaction.insertMany(
      karmaTransactions.map(({ id, ...rest }) => ({ ...rest, user: demoUser?._id }))
    );
    const karmaBalance = insertedKarma.reduce(
      (sum, t) => (t.type === 'earned' ? sum + t.points : sum - t.points),
      0
    );
    if (demoUser) {
      await User.updateOne({ _id: demoUser._id }, { $set: { karmaPoints: karmaBalance } });
    }
    console.log(`Inserted ${insertedKarma.length} karma transactions (balance: ${karmaBalance})`);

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

    const counts = {
      users: await User.countDocuments(),
      astrologers: await Astrologer.countDocuments(),
      products: await Product.countDocuments(),
      transactions: await Transaction.countDocuments(),
      karmaTransactions: await KarmaTransaction.countDocuments(),
      liveSessions: await LiveSession.countDocuments(),
    };
    console.log('Final counts:', counts);
    console.log('Database seeded successfully');
  } catch (error: any) {
    console.error('Error seeding database:', error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
    console.log('Disconnected from MongoDB');
  }
}

seed();
