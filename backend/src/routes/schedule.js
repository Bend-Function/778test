import { Router } from 'express';
import { schedule, publish, calendar } from '../controllers/scheduleController.js';

const router = Router();
router.post('/schedule', schedule);
router.post('/publish', publish);
router.get('/calendar', calendar);
export default router;
