const express = require('express');
const router = express.Router();
const { auth } = require('../middleware/auth');
const User = require('../models/User');
const { calculateMatchScore, generateRecommendations } = require('../utils/aiMatch');

// Get AI-powered match recommendations
router.get('/recommendations', auth, async (req, res) => {
  try {
    const currentUser = await User.findById(req.userId);
    const allUsers = await User.find({ 
      _id: { $ne: req.userId },
      isActive: true
    });

    const recommendations = await generateRecommendations(currentUser, allUsers);

    res.json(recommendations);
  } catch (error) {
    console.error('Recommendations error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Calculate match score with specific user
router.get('/score/:userId', auth, async (req, res) => {
  try {
    const currentUser = await User.findById(req.userId);
    const targetUser = await User.findById(req.params.userId);

    if (!targetUser) {
      return res.status(404).json({ message: 'User not found' });
    }

    const score = calculateMatchScore(currentUser, targetUser);

    // Calculate detailed breakdown
    const breakdown = {
      travelStyle: currentUser.travelStyle === targetUser.travelStyle ? 30 : 0,
      interests: Math.min(25, currentUser.interests.filter(i => 
        targetUser.interests.includes(i)
      ).length * 5),
      destinations: Math.min(20, currentUser.preferredDestinations.filter(d => 
        targetUser.preferredDestinations.includes(d)
      ).length * 7),
      languages: currentUser.languages && targetUser.languages ? 
        Math.min(15, currentUser.languages.filter(l => 
          targetUser.languages.includes(l)
        ).length * 8) : 0,
      preferences: 10
    };

    res.json({
      score,
      breakdown,
      commonInterests: currentUser.interests.filter(i => 
        targetUser.interests.includes(i)
      ),
      commonDestinations: currentUser.preferredDestinations.filter(d => 
        targetUser.preferredDestinations.includes(d)
      )
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Get match analytics
router.get('/analytics', auth, async (req, res) => {
  try {
    const currentUser = await User.findById(req.userId).populate('connections');

    const analytics = {
      totalConnections: currentUser.connections.length,
      travelStyleDistribution: {},
      interestDistribution: {},
      locationDistribution: {}
    };

    // Calculate distributions
    currentUser.connections.forEach(connection => {
      // Travel style
      analytics.travelStyleDistribution[connection.travelStyle] = 
        (analytics.travelStyleDistribution[connection.travelStyle] || 0) + 1;

      // Interests
      connection.interests.forEach(interest => {
        analytics.interestDistribution[interest] = 
          (analytics.interestDistribution[interest] || 0) + 1;
      });

      // Location
      if (connection.location?.country) {
        analytics.locationDistribution[connection.location.country] = 
          (analytics.locationDistribution[connection.location.country] || 0) + 1;
      }
    });

    res.json(analytics);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;