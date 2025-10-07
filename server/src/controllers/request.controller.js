import Request from '../models/Request.js';

export async function sendRequest(req, res) {
  const { toUser, message } = req.body;
  const exists = await Request.findOne({ fromUser: req.userId, toUser, status: 'sent' });
  if (exists) return res.status(400).json({ error: 'Request already sent' });
  const reqDoc = await Request.create({ fromUser: req.userId, toUser, message });
  req.app.get('io').to(`user:${toUser}`).emit('request:new', reqDoc);
  res.json(reqDoc);
}

export async function listRequests(req, res) {
  const sent = await Request.find({ fromUser: req.userId }).populate('toUser', 'name photos');
  const received = await Request.find({ toUser: req.userId }).populate('fromUser', 'name photos');
  res.json({ sent, received });
}

export async function updateStatus(req, res) {
  const { status } = req.body; // accepted | rejected
  const request = await Request.findById(req.params.id);
  if (!request) return res.status(404).json({ error: 'Not found' });
  if (!request.toUser.equals(req.userId)) return res.status(403).json({ error: 'Forbidden' });
  request.status = status;
  await request.save();
  req.app.get('io').to(`user:${request.fromUser}`).emit('request:update', request);
  res.json(request);
}
