import { Response } from 'express';
import Razorpay from 'razorpay';
import crypto from 'crypto';
import { AuthRequest } from '../middleware/authMiddleware';

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID || '',
  key_secret: process.env.RAZORPAY_SECRET || '',
});

export const createShopOrder = async (req: AuthRequest, res: Response): Promise<void> => {
  console.log('[Backend] createShopOrder called with body:', req.body);
  try {
    const { amount } = req.body; 

    if (!amount || amount <= 0) {
      console.log('[Backend] Invalid amount:', amount);
      res.status(400).json({ message: 'Invalid amount' });
      return;
    }

    // Razorpay amount is in paisa (multiply by 100)
    const amountInPaisa = Math.round(amount * 100);

    const options = {
      amount: amountInPaisa,
      currency: 'INR',
      receipt: `shop_${Date.now()}`,
      notes: {
        userId: req.user?._id?.toString(),
      }
    };

    console.log('[Backend] Creating Razorpay order with options:', options);
    const order = await razorpay.orders.create(options as any);
    console.log('[Backend] Order created successfully:', order.id);
    
    res.status(200).json({
      success: true,
      order,
    });
  } catch (error: any) {
    console.error('Razorpay create shop order error:', error);
    res.status(500).json({ message: error.message || 'Failed to create shop order' });
  }
};

export const verifyShopPayment = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;

    const sign = razorpay_order_id + '|' + razorpay_payment_id;
    const expectedSign = crypto
      .createHmac('sha256', process.env.RAZORPAY_SECRET || '')
      .update(sign.toString())
      .digest('hex');

    if (razorpay_signature === expectedSign) {
      // Payment is verified
      // For shop, we don't credit wallet. We just return success.
      // In a real app, we would save the Order to the database here.
      
      res.status(200).json({ 
          success: true, 
          message: 'Payment verified successfully'
      });
    } else {
      res.status(400).json({ success: false, message: 'Invalid payment signature' });
    }
  } catch (error: any) {
    console.error('Razorpay shop verify error:', error);
    res.status(500).json({ success: false, message: error.message || 'Failed to verify shop payment' });
  }
};
