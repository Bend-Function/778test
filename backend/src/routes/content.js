import { Router } from 'express';
import { generate, adapt, hashtags } from '../controllers/contentController.js';

const router = Router();
router.post('/generate', generate);
router.post('/adapt', adapt);
router.post('/hashtags', hashtags);
export default router;
