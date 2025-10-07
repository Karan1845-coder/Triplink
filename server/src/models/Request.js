import mongoose from 'mongoose';

const requestSchema = new mongoose.Schema(
  {
    fromUser: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    toUser: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    status: { type: String, enum: ['sent', 'accepted', 'rejected'], default: 'sent' },
    message: { type: String },
  },
  { timestamps: true }
);

export default mongoose.model('Request', requestSchema);
