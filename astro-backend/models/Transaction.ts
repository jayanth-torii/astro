import mongoose, { Schema, Document } from 'mongoose';

export interface ITransaction extends Document {
  user?: mongoose.Types.ObjectId;
  date: string;
  description: string;
  amount: number;
  type: 'credit' | 'debit';
  status: 'success' | 'pending' | 'failed';
  razorpayOrderId?: string;
  razorpayPaymentId?: string;
}

const TransactionSchema: Schema = new Schema(
  {
    user: { type: Schema.Types.ObjectId, ref: 'User', index: true },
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
    // Unique per Razorpay payment so a verified payment can never be credited twice.
    razorpayOrderId: { type: String },
    razorpayPaymentId: { type: String, unique: true, sparse: true },
  },
  { timestamps: true }
);

export const Transaction =
  mongoose.models.Transaction || mongoose.model<ITransaction>('Transaction', TransactionSchema);
