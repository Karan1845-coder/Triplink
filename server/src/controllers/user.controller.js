import User from '../models/User.js';
import { generateRecommendations } from '../utils/ai.js';

export async function me(req, res) {
  const user = await User.findById(req.userId);
  res.json(user);
}

export async function updateProfile(req, res) {
  const updates = req.body;
  const user = await User.findByIdAndUpdate(req.userId, updates, { new: true });
  res.json(user);
}

export async function getUser(req, res) {
  const user = await User.findById(req.params.userId);
  res.json(user);
}

export async function listRecommended(req, res) {
  try {
    const recs = await generateRecommendations(req.userId, 12);
    res.json(recs);
  } catch (e) {
    const users = await User.find({ _id: { $ne: req.userId } }).limit(12);
    res.json(users);
  }
}
