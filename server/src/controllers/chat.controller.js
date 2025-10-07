import Message from '../models/Message.js';
import Sentiment from 'sentiment';

const sentiment = new Sentiment();

export async function listMessages(req, res) {
  const { withUser } = req.query;
  const messages = await Message.find({
    $or: [
      { fromUser: req.userId, toUser: withUser },
      { fromUser: withUser, toUser: req.userId },
    ],
  }).sort({ createdAt: 1 });
  res.json(messages);
}

export async function sendMessage(req, res) {
  const { toUser, text, isSos } = req.body;
  const moodScore = sentiment.analyze(text).score;
  const mood = moodScore > 1 ? 'positive' : moodScore < -1 ? 'negative' : 'neutral';
  const msg = await Message.create({ fromUser: req.userId, toUser, text, isSos, mood });
  req.app.get('io').to(`user:${toUser}`).emit('message', msg);
  res.json(msg);
}
