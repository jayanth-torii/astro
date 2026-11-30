import { Response } from 'express';
import Razorpay from 'razorpay';
import crypto from 'crypto';
import mongoose from 'mongoose';
import { AuthRequest } from '../middleware/authMiddleware';
import { User } from '../models/User';
import { Order } from '../models/Order';
import { Transaction } from '../models/Transaction';

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID || '',
  key_secret: process.env.RAZORPAY_SECRET || '',
});

const GST_RATE = 0.18;

const isTransactionsUnsupported = (error: any) => {
  const message = error?.message || '';
  return (
    error?.code === 20 ||
    error?.codeName === 'IllegalOperation' ||
    /Transaction numbers are only allowed/i.test(message) ||
    /does not support retryable writes/i.test(message) ||
    /does not support transactions/i.test(message)
  );
};

/**
 * Marks the order paid, writes the ledger row and credits the wallet as one unit.
 * Uses a Mongo transaction when the server supports it (Atlas does); returns
 * 'unsupported' so the caller can fall back on standalone MongoDB.
 */
const applyWalletCredit = async ({
  order,
  userId,
  paymentId,
  creditAmount,
}: {
  order: InstanceType<typeof Order>;
  userId: mongoose.Types.ObjectId;
  paymentId: string;
  creditAmount: number;
}): Promise<'credited' | 'already' | 'unsupported'> => {
  const session = await mongoose.startSession();
  try {
    let outcome: 'credited' | 'already' = 'already';

    await session.withTransaction(async () => {
      const claimed = await Order.findOneAndUpdate(
        { _id: order._id, status: 'created' },
        { $set: { status: 'paid', razorpayPaymentId: paymentId } },
        { new: false, session }
      );

      if (!claimed) {
        outcome = 'already';
        return;
      }

      await Transaction.create(
        [
          {
            user: userId,
            date: new Date().toISOString(),
            description: order.isOfferApplied
              ? 'Wallet Recharge (100% cashback offer)'
              : 'Wallet Recharge',
            amount: creditAmount,
            type: 'credit',
            status: 'success',
            razorpayOrderId: order.razorpayOrderId,
            razorpayPaymentId: paymentId,
          },
        ],
        { session }
      );

      await User.updateOne(
        { _id: userId },
        { $inc: { walletBalance: creditAmount } },
        { session }
      );

      outcome = 'credited';
    });

    return outcome;
  } catch (error: any) {
    if (isTransactionsUnsupported(error)) return 'unsupported';
    // Another request wrote the ledger row for this payment.
    if (error?.code === 11000) return 'already';
    throw error;
  } finally {
    await session.endSession();
  }
};

export const createOrder = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { amount, isOfferApplied } = req.body; // Amount here is the base amount
    const baseAmount = Number(amount);

    if (!Number.isFinite(baseAmount) || baseAmount <= 0) {
      res.status(400).json({ message: 'Invalid amount' });
      return;
    }

    const gst = baseAmount * GST_RATE;
    const payableAmount = baseAmount + gst;
    const amountInPaisa = Math.round(payableAmount * 100);

    const razorpayOrder = await razorpay.orders.create({
      amount: amountInPaisa,
      currency: 'INR',
      receipt: `wallet_${Date.now()}`,
      notes: {
        userId: req.user?._id?.toString() || '',
        baseAmount,
        isOfferApplied: isOfferApplied ? 'true' : 'false',
      },
    } as any);

    // Store the order so verification can trust the amount instead of the client.
    await Order.create({
      user: req.user?._id,
      kind: 'wallet',
      razorpayOrderId: razorpayOrder.id,
      baseAmount,
      payableAmount,
      isOfferApplied: Boolean(isOfferApplied),
      status: 'created',
    });

    res.status(200).json({
      success: true,
      order: razorpayOrder,
    });
  } catch (error: any) {
    console.error('Razorpay create order error:', error);
    res.status(500).json({ message: error.message || 'Failed to create order' });
  }
};

export const verifyPayment = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;

    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      res.status(400).json({ success: false, message: 'Missing payment fields' });
      return;
    }

    const sign = razorpay_order_id + '|' + razorpay_payment_id;
    const expectedSign = crypto
      .createHmac('sha256', process.env.RAZORPAY_SECRET || '')
      .update(sign.toString())
      .digest('hex');

    if (razorpay_signature !== expectedSign) {
      res.status(400).json({ success: false, message: 'Invalid payment signature' });
      return;
    }

    const order = await Order.findOne({
      razorpayOrderId: razorpay_order_id,
      user: req.user?._id,
      kind: 'wallet',
    });

    if (!order) {
      res.status(404).json({ success: false, message: 'Order not found for this payment' });
      return;
    }

    const sendCurrentBalance = async (extra: Record<string, unknown> = {}) => {
      const current = await User.findById(req.user?._id).select('walletBalance');
      res.status(200).json({
        success: true,
        alreadyProcessed: true,
        newBalance: current?.walletBalance ?? 0,
        ...extra,
      });
    };

    // A replayed request for an order we already fulfilled must not credit again.
    if (order.status === 'paid') {
      await sendCurrentBalance();
      return;
    }

    const creditAmount = order.baseAmount * (order.isOfferApplied ? 2 : 1);
    const userId = req.user?._id as mongoose.Types.ObjectId;

    const outcome = await applyWalletCredit({
      order,
      userId,
      paymentId: razorpay_payment_id,
      creditAmount,
    });

    if (outcome === 'already') {
      await sendCurrentBalance();
      return;
    }

    // Standalone MongoDB cannot run transactions: claim the order atomically and
    // credit step by step. Atlas (replica set) always takes the path above.
    if (outcome === 'unsupported') {
      const claimed = await Order.findOneAndUpdate(
        { _id: order._id, status: 'created' },
        { $set: { status: 'paid', razorpayPaymentId: razorpay_payment_id } },
        { new: false }
      );

      if (!claimed) {
        await sendCurrentBalance();
        return;
      }

      try {
        await Transaction.create({
          user: userId,
          date: new Date().toISOString(),
          description: order.isOfferApplied
            ? 'Wallet Recharge (100% cashback offer)'
            : 'Wallet Recharge',
          amount: creditAmount,
          type: 'credit',
          status: 'success',
          razorpayOrderId: razorpay_order_id,
          razorpayPaymentId: razorpay_payment_id,
        });
      } catch (error: any) {
        if (error?.code === 11000) {
          await sendCurrentBalance();
          return;
        }
        throw error;
      }

      await User.updateOne({ _id: userId }, { $inc: { walletBalance: creditAmount } });
    }

    const user = await User.findById(userId).select('walletBalance');

    res.status(200).json({
      success: true,
      message: 'Payment verified successfully',
      credited: creditAmount,
      newBalance: user?.walletBalance ?? 0,
    });
  } catch (error: any) {
    console.error('Razorpay verify error:', error);
    res.status(500).json({ success: false, message: error.message || 'Failed to verify payment' });
  }
};
