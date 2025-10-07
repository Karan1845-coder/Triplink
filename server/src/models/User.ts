import mongoose, { Schema, InferSchemaType } from 'mongoose'

const UserSchema = new Schema({
  email: { type: String, required: true, unique: true, index: true },
  passwordHash: { type: String },
  googleId: { type: String },
  name: { type: String },
  gender: { type: String },
  bio: { type: String },
  interests: [{ type: String }],
  destination: { type: String },
  travelStyle: { type: String },
  safetyOptions: { type: String },
  photos: [{ type: String }],
  verified: { type: Boolean, default: false },
}, { timestamps: true })

export type User = InferSchemaType<typeof UserSchema>
export const UserModel = mongoose.model('User', UserSchema)
