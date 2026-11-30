import express from 'express';
import { createShopOrder, verifyShopPayment } from '../controllers/shopController';
import { protect } from '../middleware/authMiddleware';

const router = express.Router();

router.post('/create-order', protect as any, createShopOrder);
router.post('/verify-payment', protect as any, verifyShopPayment);

export default router;
