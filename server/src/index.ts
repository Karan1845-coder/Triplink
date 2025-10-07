import express from 'express'
import cors from 'cors'
import cookieParser from 'cookie-parser'
import dotenv from 'dotenv'
import mongoose from 'mongoose'
import http from 'http'
import { Server } from 'socket.io'
import authRouter from './routes/auth'
import profileRouter from './routes/profile'
import requestsRouter from './routes/requests'
import recommendRouter from './routes/recommend'

dotenv.config()

const app = express()
const server = http.createServer(app)
const io = new Server(server, {
  cors: { origin: process.env.CORS_ORIGIN?.split(',') || '*', credentials: true },
})

app.use(cors({ origin: process.env.CORS_ORIGIN?.split(',') || '*', credentials: true }))
app.use(express.json())
app.use(cookieParser())

app.get('/api/health', (_req, res) => res.json({ ok: true }))
app.use('/api/auth', authRouter)
app.use('/api/profile', profileRouter)
app.use('/api/requests', requestsRouter)
app.use('/api/recommend', recommendRouter)

async function start() {
  const mongoUri = process.env.MONGODB_URI as string
  if (!mongoUri) throw new Error('MONGODB_URI missing')
  await mongoose.connect(mongoUri)

  io.on('connection', (socket) => {
    socket.on('chat:message', (msg) => {
      io.emit('chat:message', msg)
    })
    socket.on('disconnect', () => {})
  })

  const port = Number(process.env.PORT || 4000)
  server.listen(port, () => console.log(`server listening on ${port}`))
}

start().catch((err) => {
  console.error(err)
  process.exit(1)
})
