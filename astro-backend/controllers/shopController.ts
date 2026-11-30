import { Response } from 'express';
import Razorpay from 'razorpay';
import crypto from 'crypto';
import { AuthRequest } from '../middleware/authMiddleware';
import { Order } from '../models/Order';

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID || '',
  key_secret: process.env.RAZORPAY_SECRET || '',
});

export const createShopOrder = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const amount = Number(req.body.amount);

    if (!Number.isFinite(amount) || amount <= 0) {
      res.status(400).json({ message: 'Invalid amount' });
      return;
    }

    const amountInPaisa = Math.round(amount * 100);

    const razorpayOrder = await razorpay.orders.create({
      amount: amountInPaisa,
      currency: 'INR',
      receipt: `shop_${Date.now()}`,
      notes: {
        userId: req.user?._id?.toString() || '',
      },
    } as any);

    await Order.create({
      user: req.user?._id,
      kind: 'shop',
      razorpayOrderId: razorpayOrder.id,
      baseAmount: amount,
      payableAmount: amount,
      isOfferApplied: false,
      status: 'created',
    });

    res.status(200).json({
      success: true,
      order: razorpayOrder,
    });
  } catch (error: any) {
    console.error('Razorpay create shop order error:', error);
    res.status(500).json({ message: error.message || 'Failed to create shop order' });
  }
};

export const verifyShopPayment = async (req: AuthRequest, res: Response): Promise<void> => {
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
      kind: 'shop',
    });

    if (!order) {
      res.status(404).json({ success: false, message: 'Order not found for this payment' });
      return;
    }

    if (order.status === 'paid') {
      res.status(200).json({
        success: true,
        alreadyProcessed: true,
        message: 'Payment already verified',
        orderId: order._id,
      });
      return;
    }

    const claimed = await Order.findOneAndUpdate(
      { _id: order._id, status: 'created' },
      { $set: { status: 'paid', razorpayPaymentId: razorpay_payment_id } },
      { new: false }
    );

    if (!claimed) {
      res.status(200).json({
        success: true,
        alreadyProcessed: true,
        message: 'Payment already verified',
        orderId: order._id,
      });
      return;
    }

    res.status(200).json({
      success: true,
      message: 'Payment verified successfully',
      orderId: order._id,
    });
  } catch (error: any) {
    console.error('Razorpay shop verify error:', error);
    res.status(500).json({ success: false, message: error.message || 'Failed to verify shop payment' });
  }
};
