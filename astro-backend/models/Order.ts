import mongoose, { Schema, Document } from 'mongoose';

export interface IOrder extends Document {
  user: mongoose.Types.ObjectId;
  kind: 'wallet' | 'shop';
  razorpayOrderId: string;
  razorpayPaymentId?: string;
  baseAmount: number;
  payableAmount: number;
  isOfferApplied: boolean;
  status: 'created' | 'paid' | 'failed';
}

const OrderSchema: Schema = new Schema(
  {
    user: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    kind: {
      type: String,
      enum: ['wallet', 'shop'],
      required: true,
    },
    razorpayOrderId: { type: String, required: true, unique: true },
    razorpayPaymentId: { type: String },
    baseAmount: { type: Number, required: true },
    payableAmount: { type: Number, required: true },
    isOfferApplied: { type: Boolean, default: false },
    status: {
      type: String,
      enum: ['created', 'paid', 'failed'],
      required: true,
      default: 'created',
    },
  },
  { timestamps: true }
);

export const Order =
  mongoose.models.Order || mongoose.model<IOrder>('Order', OrderSchema);
