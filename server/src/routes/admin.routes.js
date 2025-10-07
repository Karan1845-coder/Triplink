import { Router } from 'express';
import { authRequired } from '../middleware/auth.js';
import { stats, listUsers } from '../controllers/admin.controller.js';

const router = Router();

router.get('/stats', authRequired, stats);
router.get('/users', authRequired, listUsers);

export default router;
