const mongoose = require('mongoose');

const safetyAlertSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  type: {
    type: String,
    enum: ['sos', 'report', 'location-share'],
    required: true
  },
  message: {
    type: String
  },
  location: {
    coordinates: {
      lat: Number,
      lng: Number
    },
    address: String
  },
  relatedUser: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  status: {
    type: String,
    enum: ['active', 'resolved', 'false-alarm'],
    default: 'active'
  },
  priority: {
    type: String,
    enum: ['low', 'medium', 'high', 'critical'],
    default: 'medium'
  },
  resolvedAt: Date,
  resolvedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  notes: String
}, {
  timestamps: true
});

const reportSchema = new mongoose.Schema({
  reporter: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  reportedUser: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  reason: {
    type: String,
    enum: ['fake-profile', 'harassment', 'scam', 'inappropriate-content', 'safety-concern', 'other'],
    required: true
  },
  description: {
    type: String,
    required: true
  },
  evidence: [{
    type: String
  }],
  status: {
    type: String,
    enum: ['pending', 'investigating', 'resolved', 'dismissed'],
    default: 'pending'
  },
  adminNotes: String,
  actionTaken: String
}, {
  timestamps: true
});

const SafetyAlert = mongoose.model('SafetyAlert', safetyAlertSchema);
const Report = mongoose.model('Report', reportSchema);

module.exports = { SafetyAlert, Report };