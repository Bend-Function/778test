import { Router } from 'express';
import { plans, fakeCheckout } from '../controllers/billingController.js';

const router = Router();
router.get('/plans', plans);
router.post('/checkout', fakeCheckout);
export default router;
