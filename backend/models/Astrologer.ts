import mongoose, { Schema, Document } from 'mongoose';

export interface IAstrologer extends Document {
  name: string;
  avatar: string;
  skills: string[];
  experience: number;
  rating: number;
  reviews: number;
  price: number;
  language: string;
  status: 'online' | 'busy' | 'away';
  bio: string;
}

const AstrologerSchema: Schema = new Schema(
  {
    name: { type: String, required: true },
    avatar: { type: String, required: true },
    skills: { type: [String], required: true },
    experience: { type: Number, required: true },
    rating: { type: Number, required: true },
    reviews: { type: Number, required: true },
    price: { type: Number, required: true },
    language: { type: String, required: true },
    status: {
      type: String,
      enum: ['online', 'busy', 'away'],
      required: true,
      default: 'online',
    },
    bio: { type: String, required: true },
  },
  { timestamps: true }
);

export const Astrologer =
  mongoose.models.Astrologer || mongoose.model<IAstrologer>('Astrologer', AstrologerSchema);
