import { Router } from 'express';
import { authRequired } from '../middleware/auth.js';
import { me, updateProfile, getUser, listRecommended } from '../controllers/user.controller.js';

const router = Router();

router.get('/me', authRequired, me);
router.put('/me', authRequired, updateProfile);
router.get('/recommended', authRequired, listRecommended);
router.get('/:userId', authRequired, getUser);

export default router;
