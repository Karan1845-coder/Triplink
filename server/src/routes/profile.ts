import { Router } from 'express'
import { requireAuth, AuthRequest } from '../middleware/auth'
import { UserModel } from '../models/User'

const router = Router()

router.get('/me', requireAuth, async (req: AuthRequest, res) => {
  const me = await UserModel.findById(req.userId)
  res.json(me)
})

router.put('/me', requireAuth, async (req: AuthRequest, res) => {
  const me = await UserModel.findByIdAndUpdate(req.userId, req.body, { new: true })
  res.json(me)
})

router.get('/:id', requireAuth, async (req, res) => {
  const u = await UserModel.findById(req.params.id)
  res.json(u)
})

export default router
