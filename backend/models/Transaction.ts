import mongoose, { Schema, Document } from 'mongoose';

export interface ITransaction extends Document {
  date: string;
  description: string;
  amount: number;
  type: 'credit' | 'debit';
  status: 'success' | 'pending' | 'failed';
}

const TransactionSchema: Schema = new Schema(
  {
    date: { type: String, required: true },
    description: { type: String, required: true },
    amount: { type: Number, required: true },
    type: {
      type: String,
      enum: ['credit', 'debit'],
      required: true,
    },
    status: {
      type: String,
      enum: ['success', 'pending', 'failed'],
      required: true,
      default: 'pending',
    },
  },
  { timestamps: true }
);

export const Transaction =
  mongoose.models.Transaction || mongoose.model<ITransaction>('Transaction', TransactionSchema);
