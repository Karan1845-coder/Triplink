import { Router } from 'express';
import { authRequired } from '../middleware/auth.js';
import { sendRequest, listRequests, updateStatus } from '../controllers/request.controller.js';

const router = Router();

router.post('/', authRequired, sendRequest);
router.get('/', authRequired, listRequests);
router.put('/:id', authRequired, updateStatus);

export default router;
