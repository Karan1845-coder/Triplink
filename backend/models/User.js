const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },
  password: {
    type: String,
    required: function() {
      return !this.googleId;
    }
  },
  googleId: {
    type: String,
    unique: true,
    sparse: true
  },
  avatar: {
    type: String,
    default: 'https://via.placeholder.com/150'
  },
  bio: {
    type: String,
    maxlength: 500
  },
  gender: {
    type: String,
    enum: ['male', 'female', 'non-binary', 'prefer-not-to-say'],
    required: true
  },
  dateOfBirth: {
    type: Date
  },
  location: {
    city: String,
    country: String,
    coordinates: {
      lat: Number,
      lng: Number
    }
  },
  interests: [{
    type: String
  }],
  travelStyle: {
    type: String,
    enum: ['adventure', 'luxury', 'budget', 'cultural', 'relaxation', 'party', 'eco-friendly'],
    required: true
  },
  preferredDestinations: [{
    type: String
  }],
  languages: [{
    type: String
  }],
  photos: [{
    type: String
  }],
  safetySettings: {
    shareLocation: {
      type: Boolean,
      default: false
    },
    emergencyContacts: [{
      name: String,
      phone: String,
      email: String
    }],
    verificationBadge: {
      type: Boolean,
      default: false
    },
    backgroundCheck: {
      type: Boolean,
      default: false
    }
  },
  preferences: {
    ageRange: {
      min: { type: Number, default: 18 },
      max: { type: Number, default: 65 }
    },
    preferredGender: {
      type: String,
      enum: ['male', 'female', 'non-binary', 'any'],
      default: 'any'
    },
    groupSize: {
      type: String,
      enum: ['solo', 'pair', 'small-group', 'large-group', 'any'],
      default: 'any'
    }
  },
  aiProfile: {
    personalityTraits: {
      type: Map,
      of: Number
    },
    compatibility: {
      type: Map,
      of: Number
    },
    trustScore: {
      type: Number,
      default: 50,
      min: 0,
      max: 100
    }
  },
  connections: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }],
  blocked: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }],
  isAdmin: {
    type: Boolean,
    default: false
  },
  isActive: {
    type: Boolean,
    default: true
  },
  lastActive: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

// Hash password before saving
userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  
  try {
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (error) {
    next(error);
  }
});

// Method to compare passwords
userSchema.methods.comparePassword = async function(candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

module.exports = mongoose.model('User', userSchema);