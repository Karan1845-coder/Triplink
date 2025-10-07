import mongoose from 'mongoose';

const preferenceSchema = new mongoose.Schema({
  gender: { type: String },
  interests: [{ type: String }],
  destination: { type: String },
  travelStyle: { type: String },
  safetyOptions: {
    verified: { type: Boolean, default: false },
    shareLocation: { type: Boolean, default: false },
    emergencyContact: { name: String, phone: String },
  },
});

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    passwordHash: { type: String },
    googleId: { type: String },
    bio: { type: String },
    photos: [{ type: String }],
    preferences: preferenceSchema,
    matchScores: [{ userId: mongoose.Schema.Types.ObjectId, score: Number }],
    lastActiveAt: { type: Date, default: Date.now },
    role: { type: String, enum: ['user', 'admin'], default: 'user' },
  },
  { timestamps: true }
);

export default mongoose.model('User', userSchema);
