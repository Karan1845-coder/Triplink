import { Router } from 'express'
import { requireAuth, AuthRequest } from '../middleware/auth'
import { UserModel } from '../models/User'
import { scoreCompatibility } from '../services/matchmaking'

const router = Router()

router.get('/', requireAuth, async (req: AuthRequest, res) => {
  const me = await UserModel.findById(req.userId)
  if (!me) return res.json([])
  const others = await UserModel.find({ _id: { $ne: me._id } }).limit(20)
  const withScores = others.map((u) => ({ user: u, score: scoreCompatibility(me, u) }))
  withScores.sort((a, b) => b.score - a.score)
  res.json(withScores)
})

export default router
