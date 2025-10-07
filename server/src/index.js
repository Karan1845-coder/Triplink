import express from 'express';
import http from 'http';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import dotenv from 'dotenv';
import { Server as SocketIOServer } from 'socket.io';
import mongoose from 'mongoose';

import { connectMongo } from './utils/mongo.js';
import authRoutes from './routes/auth.routes.js';
import userRoutes from './routes/user.routes.js';
import requestRoutes from './routes/request.routes.js';
import chatRoutes from './routes/chat.routes.js';
import adminRoutes from './routes/admin.routes.js';

dotenv.config();

const app = express();
const server = http.createServer(app);
const io = new SocketIOServer(server, {
  cors: {
    origin: process.env.CLIENT_ORIGIN || 'http://localhost:5173',
    credentials: true,
  },
});

app.set('io', io);

app.use(cors({ origin: process.env.CLIENT_ORIGIN || 'http://localhost:5173', credentials: true }));
app.use(express.json({ limit: '1mb' }));
app.use(cookieParser());

app.get('/health', (req, res) => {
  res.json({ status: 'ok', uptime: process.uptime() });
});

app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/requests', requestRoutes);
app.use('/api/chat', chatRoutes);
app.use('/api/admin', adminRoutes);

io.on('connection', (socket) => {
  socket.on('join', (userId) => {
    socket.join(`user:${userId}`);
  });

  socket.on('typing', ({ toUserId, fromUserId }) => {
    io.to(`user:${toUserId}`).emit('typing', { fromUserId });
  });

  socket.on('message', ({ toUserId, message }) => {
    io.to(`user:${toUserId}`).emit('message', message);
  });
  socket.on('disconnect', () => {});
});

const PORT = process.env.PORT || 4000;
server.on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    const fallback = Math.floor(20000 + Math.random() * 20000);
    console.warn(`[Server] Port in use, retrying on ${fallback}`);
    server.listen(fallback);
  } else {
    throw err;
  }
});

(async () => {
  await connectMongo();
  server.listen(PORT, () => {
    console.log(`Server listening on http://localhost:${PORT}`);
  });
})();
