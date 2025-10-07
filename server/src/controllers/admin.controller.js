import User from '../models/User.js';
import Request from '../models/Request.js';

export async function stats(req, res) {
  const [users, requests] = await Promise.all([
    User.countDocuments(),
    Request.countDocuments(),
  ]);
  res.json({ users, requests });
}

export async function listUsers(req, res) {
  const users = await User.find().select('name email role createdAt');
  res.json(users);
}
