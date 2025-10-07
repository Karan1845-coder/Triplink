import { Router } from 'express'
import { AuthRequest, requireAuth } from '../middleware/auth'
import { RequestModel } from '../models/Request'

const router = Router()

router.get('/', requireAuth, async (req: AuthRequest, res) => {
  const sent = await RequestModel.find({ from: req.userId })
  const received = await RequestModel.find({ to: req.userId })
  res.json({ sent, received })
})

router.post('/', requireAuth, async (req: AuthRequest, res) => {
  const { to } = req.body
  const r = await RequestModel.create({ from: req.userId, to })
  res.json(r)
})

router.post('/:id/accept', requireAuth, async (req, res) => {
  const r = await RequestModel.findOneAndUpdate({ _id: req.params.id, to: (req as AuthRequest).userId }, { status: 'accepted' }, { new: true })
  res.json(r)
})

router.post('/:id/reject', requireAuth, async (req, res) => {
  const r = await RequestModel.findOneAndUpdate({ _id: req.params.id, to: (req as AuthRequest).userId }, { status: 'rejected' }, { new: true })
  res.json(r)
})

export default router
