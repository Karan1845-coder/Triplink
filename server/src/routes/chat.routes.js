import { Router } from 'express';
import { authRequired } from '../middleware/auth.js';
import { listMessages, sendMessage } from '../controllers/chat.controller.js';

const router = Router();

router.get('/', authRequired, listMessages);
router.post('/', authRequired, sendMessage);

export default router;
