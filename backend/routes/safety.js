const express = require('express');
const router = express.Router();
const { auth } = require('../middleware/auth');
const { SafetyAlert, Report } = require('../models/Safety');

// Create SOS alert
router.post('/sos', auth, async (req, res) => {
  try {
    const { message, location, relatedUser } = req.body;

    const alert = new SafetyAlert({
      user: req.userId,
      type: 'sos',
      message,
      location,
      relatedUser,
      priority: 'critical'
    });

    await alert.save();

    res.status(201).json(alert);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Get user's safety alerts
router.get('/alerts', auth, async (req, res) => {
  try {
    const alerts = await SafetyAlert.find({ user: req.userId })
      .populate('relatedUser', '-password -email')
      .sort({ createdAt: -1 });

    res.json(alerts);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Update emergency contacts
router.put('/emergency-contacts', auth, async (req, res) => {
  try {
    const User = require('../models/User');
    const { emergencyContacts } = req.body;

    const user = await User.findByIdAndUpdate(
      req.userId,
      { 'safetySettings.emergencyContacts': emergencyContacts },
      { new: true }
    ).select('-password');

    res.json(user.safetySettings.emergencyContacts);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Submit report
router.post('/report', auth, async (req, res) => {
  try {
    const { reportedUser, reason, description, evidence } = req.body;

    const report = new Report({
      reporter: req.userId,
      reportedUser,
      reason,
      description,
      evidence
    });

    await report.save();

    res.status(201).json({ message: 'Report submitted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Get user's reports
router.get('/reports', auth, async (req, res) => {
  try {
    const reports = await Report.find({ reporter: req.userId })
      .populate('reportedUser', '-password -email')
      .sort({ createdAt: -1 });

    res.json(reports);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Share location
router.post('/share-location', auth, async (req, res) => {
  try {
    const { location } = req.body;

    const alert = new SafetyAlert({
      user: req.userId,
      type: 'location-share',
      location,
      priority: 'low'
    });

    await alert.save();

    res.json({ message: 'Location shared successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;