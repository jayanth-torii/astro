import mongoose, { Schema, Document } from 'mongoose';
import { IAstrologer } from './Astrologer';

export interface ILiveSession extends Document {
  title: string;
  description: string;
  astrologer: mongoose.Types.ObjectId | IAstrologer;
  status: 'live' | 'upcoming';
  startTime: string;
  image: string;
}

const LiveSessionSchema: Schema = new Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    astrologer: {
      type: Schema.Types.ObjectId,
      ref: 'Astrologer',
      required: true,
    },
    status: {
      type: String,
      enum: ['live', 'upcoming'],
      required: true,
    },
    startTime: { type: String, required: true },
    image: { type: String, required: true },
  },
  { timestamps: true }
);

export const LiveSession =
  mongoose.models.LiveSession || mongoose.model<ILiveSession>('LiveSession', LiveSessionSchema);
