import mongoose, { Schema, InferSchemaType, Types } from 'mongoose'

const MessageSchema = new Schema({
  from: { type: Types.ObjectId, ref: 'User', required: true },
  to: { type: Types.ObjectId, ref: 'User', required: true },
  text: { type: String, required: true },
  sentiment: { type: String },
}, { timestamps: true })

export type Message = InferSchemaType<typeof MessageSchema>
export const MessageModel = mongoose.model('Message', MessageSchema)
