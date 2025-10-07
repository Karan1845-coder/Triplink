import mongoose, { Schema, InferSchemaType, Types } from 'mongoose'

const RequestSchema = new Schema({
  from: { type: Types.ObjectId, ref: 'User', required: true },
  to: { type: Types.ObjectId, ref: 'User', required: true },
  status: { type: String, enum: ['sent','accepted','rejected'], default: 'sent' },
}, { timestamps: true })

export type Request = InferSchemaType<typeof RequestSchema>
export const RequestModel = mongoose.model('Request', RequestSchema)
