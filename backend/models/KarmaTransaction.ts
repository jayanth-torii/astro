import mongoose, { Schema, Document } from 'mongoose';

export interface IKarmaTransaction extends Document {
  date: string;
  description: string;
  points: number;
  type: 'earned' | 'spent';
}

const KarmaTransactionSchema: Schema = new Schema(
  {
    date: { type: String, required: true },
    description: { type: String, required: true },
    points: { type: Number, required: true },
    type: {
      type: String,
      enum: ['earned', 'spent'],
      required: true,
    },
  },
  { timestamps: true }
);

export const KarmaTransaction =
  mongoose.models.KarmaTransaction ||
  mongoose.model<IKarmaTransaction>('KarmaTransaction', KarmaTransactionSchema);
