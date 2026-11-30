import mongoose, { Schema, Document } from 'mongoose';

/**
 * One document per minute, written by the backend scheduler.
 * Keeps a time series of collection sizes so we can see how the DB grows.
 */
export interface IMinuteSnapshot extends Document {
  minute: Date;
  collections: Map<string, number>;
  totalDocuments: number;
  uptimeSeconds: number;
  memoryMb: number;
}

const MinuteSnapshotSchema: Schema = new Schema(
  {
    minute: { type: Date, required: true, unique: true },
    collections: { type: Map, of: Number, default: {} },
    totalDocuments: { type: Number, required: true },
    uptimeSeconds: { type: Number, required: true },
    memoryMb: { type: Number, required: true },
  },
  { timestamps: true }
);

export const MinuteSnapshot =
  mongoose.models.MinuteSnapshot ||
  mongoose.model<IMinuteSnapshot>('MinuteSnapshot', MinuteSnapshotSchema);
