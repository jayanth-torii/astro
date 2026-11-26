import mongoose, { Schema, Document } from 'mongoose';

export interface IProduct extends Document {
  name: string;
  category: 'Bracelets' | 'Yantras' | 'Pendants' | 'Rudraksha' | 'Gemstones' | 'Dome Trees';
  purpose?: ('Money Magnet' | 'Healing' | 'Love' | 'Protection')[];
  price: number;
  originalPrice?: number;
  images: string[];
  description: string;
  benefits: string[];
  howToWear: string;
  rating: number;
  reviews: number;
}

const ProductSchema: Schema = new Schema(
  {
    name: { type: String, required: true },
    category: {
      type: String,
      enum: ['Bracelets', 'Yantras', 'Pendants', 'Rudraksha', 'Gemstones', 'Dome Trees'],
      required: true,
    },
    purpose: {
      type: [String],
      enum: ['Money Magnet', 'Healing', 'Love', 'Protection'],
      default: [],
    },
    price: { type: Number, required: true },
    originalPrice: { type: Number },
    images: { type: [String], required: true },
    description: { type: String, required: true },
    benefits: { type: [String], required: true },
    howToWear: { type: String, required: true },
    rating: { type: Number, required: true, default: 0 },
    reviews: { type: Number, required: true, default: 0 },
  },
  { timestamps: true }
);

export const Product =
  mongoose.models.Product || mongoose.model<IProduct>('Product', ProductSchema);
