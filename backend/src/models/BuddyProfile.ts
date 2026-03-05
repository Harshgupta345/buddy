import { Schema, model, type Document, Types } from 'mongoose';

export interface IBuddyProfile extends Document {
  user: Types.ObjectId;
  budgetRange: { min: number; max: number };
  travelDates: { start: Date; end: Date };
  interests: string[];
  preferredCity: string;
  languages: string[];
}

const buddyProfileSchema = new Schema<IBuddyProfile>(
  {
    user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    budgetRange: {
      min: { type: Number, required: true },
      max: { type: Number, required: true }
    },
    travelDates: {
      start: { type: Date, required: true },
      end: { type: Date, required: true }
    },
    interests: [{ type: String }],
    preferredCity: { type: String, required: true },
    languages: [{ type: String }]
  },
  { timestamps: true }
);

export const BuddyProfile = model<IBuddyProfile>(
  'BuddyProfile',
  buddyProfileSchema
);

