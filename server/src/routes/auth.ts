import { Router } from 'express'
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import { OAuth2Client } from 'google-auth-library'
import { UserModel } from '../models/User'

const router = Router()

router.post('/signup', async (req, res) => {
  const { email, password, name } = req.body
  const exists = await UserModel.findOne({ email })
  if (exists) return res.status(400).json({ error: 'email_exists' })
  const passwordHash = password ? await bcrypt.hash(password, 10) : undefined
  const user = await UserModel.create({ email, passwordHash, name })
  const token = jwt.sign({}, process.env.JWT_SECRET as string, { subject: user.id })
  res.json({ token, user })
})

router.post('/login', async (req, res) => {
  const { email, password } = req.body
  const user = await UserModel.findOne({ email })
  if (!user || !user.passwordHash) return res.status(400).json({ error: 'invalid_credentials' })
  const ok = await bcrypt.compare(password, user.passwordHash)
  if (!ok) return res.status(400).json({ error: 'invalid_credentials' })
  const token = jwt.sign({}, process.env.JWT_SECRET as string, { subject: user.id })
  res.json({ token, user })
})

router.post('/google', async (req, res) => {
  const { credential } = req.body
  const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID)
  const ticket = await client.verifyIdToken({ idToken: credential, audience: process.env.GOOGLE_CLIENT_ID as string })
  const payload = ticket.getPayload?.()
  if (!payload?.email) return res.status(400).json({ error: 'google_failed' })
  let user = await UserModel.findOne({ email: payload.email })
  if (!user) user = await UserModel.create({ email: payload.email, googleId: payload.sub, name: payload.name })
  const token = jwt.sign({}, process.env.JWT_SECRET as string, { subject: user.id })
  res.json({ token, user })
})

export default router
