import express from 'express';
import { createOrder, verifyPayment } from '../controllers/walletController';
import { protect } from '../middleware/authMiddleware';

const router = express.Router();

router.post('/create-order', protect as any, createOrder);
router.post('/verify-payment', protect as any, verifyPayment);

export default router;
