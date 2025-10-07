const express = require('express');
const router = express.Router();
const { auth } = require('../middleware/auth');
const ConnectionRequest = require('../models/ConnectionRequest');
const User = require('../models/User');
const { calculateMatchScore } = require('../utils/aiMatch');

// Send connection request
router.post('/', auth, async (req, res) => {
  try {
    const { receiverId, message } = req.body;

    if (receiverId === req.userId.toString()) {
      return res.status(400).json({ message: 'Cannot send request to yourself' });
    }

    // Check if request already exists
    const existingRequest = await ConnectionRequest.findOne({
      $or: [
        { sender: req.userId, receiver: receiverId },
        { sender: receiverId, receiver: req.userId }
      ]
    });

    if (existingRequest) {
      return res.status(400).json({ message: 'Connection request already exists' });
    }

    // Calculate match score
    const sender = await User.findById(req.userId);
    const receiver = await User.findById(receiverId);

    if (!receiver) {
      return res.status(404).json({ message: 'User not found' });
    }

    const matchScore = calculateMatchScore(sender, receiver);

    const request = new ConnectionRequest({
      sender: req.userId,
      receiver: receiverId,
      message,
      matchScore
    });

    await request.save();

    res.status(201).json(request);
  } catch (error) {
    console.error('Send request error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get sent requests
router.get('/sent', auth, async (req, res) => {
  try {
    const requests = await ConnectionRequest.find({ sender: req.userId })
      .populate('receiver', '-password -email')
      .sort({ createdAt: -1 });

    res.json(requests);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Get received requests
router.get('/received', auth, async (req, res) => {
  try {
    const requests = await ConnectionRequest.find({ 
      receiver: req.userId,
      status: 'pending'
    })
      .populate('sender', '-password -email')
      .sort({ createdAt: -1 });

    res.json(requests);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Get accepted requests (connections)
router.get('/accepted', auth, async (req, res) => {
  try {
    const requests = await ConnectionRequest.find({
      $or: [
        { sender: req.userId, status: 'accepted' },
        { receiver: req.userId, status: 'accepted' }
      ]
    })
      .populate('sender', '-password -email')
      .populate('receiver', '-password -email')
      .sort({ updatedAt: -1 });

    res.json(requests);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Accept connection request
router.put('/:id/accept', auth, async (req, res) => {
  try {
    const request = await ConnectionRequest.findById(req.params.id);

    if (!request) {
      return res.status(404).json({ message: 'Request not found' });
    }

    if (request.receiver.toString() !== req.userId.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    request.status = 'accepted';
    await request.save();

    // Add to connections
    await User.findByIdAndUpdate(request.sender, {
      $addToSet: { connections: request.receiver }
    });

    await User.findByIdAndUpdate(request.receiver, {
      $addToSet: { connections: request.sender }
    });

    res.json(request);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Reject connection request
router.put('/:id/reject', auth, async (req, res) => {
  try {
    const request = await ConnectionRequest.findById(req.params.id);

    if (!request) {
      return res.status(404).json({ message: 'Request not found' });
    }

    if (request.receiver.toString() !== req.userId.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    request.status = 'rejected';
    await request.save();

    res.json(request);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Cancel sent request
router.delete('/:id', auth, async (req, res) => {
  try {
    const request = await ConnectionRequest.findById(req.params.id);

    if (!request) {
      return res.status(404).json({ message: 'Request not found' });
    }

    if (request.sender.toString() !== req.userId.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    await request.deleteOne();

    res.json({ message: 'Request cancelled' });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;