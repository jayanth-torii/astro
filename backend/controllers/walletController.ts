import { Response } from 'express';
import Razorpay from 'razorpay';
import crypto from 'crypto';
import { AuthRequest } from '../middleware/authMiddleware';
import { User } from '../models/User';
import { Transaction } from '../models/Transaction'; // Assume we have a transaction model or we just update user
// Actually let's just update the user's walletBalance for now if Transaction doesn't exist.

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID || '',
  key_secret: process.env.RAZORPAY_SECRET || '',
});

export const createOrder = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { amount, isOfferApplied } = req.body; // Amount here is the base amount

    if (!amount || amount <= 0) {
      res.status(400).json({ message: 'Invalid amount' });
      return;
    }

    const gst = amount * 0.18;
    const payableAmount = amount + gst;
    
    // Razorpay amount is in paisa (multiply by 100)
    const amountInPaisa = Math.round(payableAmount * 100);

    const options = {
      amount: amountInPaisa,
      currency: 'INR',
      receipt: `wallet_${Date.now()}`,
      notes: {
        userId: req.user?._id?.toString(),
        baseAmount: amount,
        isOfferApplied: isOfferApplied ? 'true' : 'false'
      }
    };

    const order = await razorpay.orders.create(options as any);
    
    res.status(200).json({
      success: true,
      order,
    });
  } catch (error: any) {
    console.error('Razorpay create order error:', error);
    res.status(500).json({ message: error.message || 'Failed to create order' });
  }
};

export const verifyPayment = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature, baseAmount, isOfferApplied } = req.body;

    const sign = razorpay_order_id + '|' + razorpay_payment_id;
    const expectedSign = crypto
      .createHmac('sha256', process.env.RAZORPAY_SECRET || '')
      .update(sign.toString())
      .digest('hex');

    if (razorpay_signature === expectedSign) {
      // Payment is verified
      
      // Calculate how much to credit
      let creditAmount = Number(baseAmount);
      if (isOfferApplied) {
        creditAmount *= 2; // 100% extra cashback
      }

      // Update User Wallet
      const user = await User.findById(req.user?._id);
      if (user) {
        user.walletBalance = (user.walletBalance || 0) + creditAmount;
        await user.save();
        
        // Return success
        res.status(200).json({ 
            success: true, 
            message: 'Payment verified successfully',
            newBalance: user.walletBalance
        });
      } else {
        res.status(404).json({ success: false, message: 'User not found' });
      }
    } else {
      res.status(400).json({ success: false, message: 'Invalid payment signature' });
    }
  } catch (error: any) {
    console.error('Razorpay verify error:', error);
    res.status(500).json({ success: false, message: error.message || 'Failed to verify payment' });
  }
};
