const express = require('express');
const router = express.Router();
const { auth, adminAuth } = require('../middleware/auth');
const User = require('../models/User');
const { SafetyAlert, Report } = require('../models/Safety');
const ConnectionRequest = require('../models/ConnectionRequest');
const Chat = require('../models/Chat');

// Get dashboard statistics
router.get('/stats', auth, adminAuth, async (req, res) => {
  try {
    const stats = {
      totalUsers: await User.countDocuments(),
      activeUsers: await User.countDocuments({ isActive: true }),
      totalConnections: await ConnectionRequest.countDocuments({ status: 'accepted' }),
      pendingReports: await Report.countDocuments({ status: 'pending' }),
      activeAlerts: await SafetyAlert.countDocuments({ status: 'active' }),
      totalChats: await Chat.countDocuments({ isActive: true })
    };

    res.json(stats);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Get all users
router.get('/users', auth, adminAuth, async (req, res) => {
  try {
    const { page = 1, limit = 20, search, status } = req.query;

    const query = {};
    
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } }
      ];
    }

    if (status) {
      query.isActive = status === 'active';
    }

    const users = await User.find(query)
      .select('-password')
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .sort({ createdAt: -1 });

    const count = await User.countDocuments(query);

    res.json({
      users,
      totalPages: Math.ceil(count / limit),
      currentPage: page,
      total: count
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Deactivate user
router.put('/users/:id/deactivate', auth, adminAuth, async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.params.id,
      { isActive: false },
      { new: true }
    ).select('-password');

    res.json(user);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Activate user
router.put('/users/:id/activate', auth, adminAuth, async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.params.id,
      { isActive: true },
      { new: true }
    ).select('-password');

    res.json(user);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Get all reports
router.get('/reports', auth, adminAuth, async (req, res) => {
  try {
    const { page = 1, limit = 20, status } = req.query;

    const query = {};
    if (status) {
      query.status = status;
    }

    const reports = await Report.find(query)
      .populate('reporter', '-password')
      .populate('reportedUser', '-password')
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .sort({ createdAt: -1 });

    const count = await Report.countDocuments(query);

    res.json({
      reports,
      totalPages: Math.ceil(count / limit),
      currentPage: page,
      total: count
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Update report status
router.put('/reports/:id', auth, adminAuth, async (req, res) => {
  try {
    const { status, adminNotes, actionTaken } = req.body;

    const report = await Report.findByIdAndUpdate(
      req.params.id,
      { status, adminNotes, actionTaken },
      { new: true }
    )
      .populate('reporter', '-password')
      .populate('reportedUser', '-password');

    res.json(report);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Get all safety alerts
router.get('/alerts', auth, adminAuth, async (req, res) => {
  try {
    const { page = 1, limit = 20, status } = req.query;

    const query = {};
    if (status) {
      query.status = status;
    }

    const alerts = await SafetyAlert.find(query)
      .populate('user', '-password')
      .populate('relatedUser', '-password')
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .sort({ createdAt: -1 });

    const count = await SafetyAlert.countDocuments(query);

    res.json({
      alerts,
      totalPages: Math.ceil(count / limit),
      currentPage: page,
      total: count
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Resolve safety alert
router.put('/alerts/:id/resolve', auth, adminAuth, async (req, res) => {
  try {
    const { status, notes } = req.body;

    const alert = await SafetyAlert.findByIdAndUpdate(
      req.params.id,
      { 
        status, 
        notes,
        resolvedAt: Date.now(),
        resolvedBy: req.userId
      },
      { new: true }
    )
      .populate('user', '-password')
      .populate('relatedUser', '-password');

    res.json(alert);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;