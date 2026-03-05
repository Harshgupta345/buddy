import { Schema, model, type Document } from 'mongoose';

export interface IGuide extends Document {
  name: string;
  city: string;
  pricePerDay: number;
  rating: number;
  languages: string[];
  verified: boolean;
}

const guideSchema = new Schema<IGuide>(
  {
    name: { type: String, required: true },
    city: { type: String, required: true },
    pricePerDay: { type: Number, required: true },
    rating: { type: Number, default: 4.5 },
    languages: [{ type: String }],
    verified: { type: Boolean, default: true }
  },
  { timestamps: true }
);

export const Guide = model<IGuide>('Guide', guideSchema);

