import { Router } from 'express';
import { saveProfile, connectSocial, disconnectSocial } from '../controllers/brandController.js';

const router = Router();
router.post('/profile', saveProfile);
router.post('/connect', connectSocial);
router.post('/disconnect', disconnectSocial);
export default router;
