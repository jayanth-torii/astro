import mongoose, { Schema, Document } from 'mongoose';

export interface IKarmaTransaction extends Document {
  user?: mongoose.Types.ObjectId;
  date: string;
  description: string;
  points: number;
  type: 'earned' | 'spent';
}

const KarmaTransactionSchema: Schema = new Schema(
  {
    user: { type: Schema.Types.ObjectId, ref: 'User', index: true },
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
