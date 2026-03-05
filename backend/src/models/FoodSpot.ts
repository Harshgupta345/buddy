import { Schema, model, type Document } from 'mongoose';

export interface IFoodSpot extends Document {
  name: string;
  city: string;
  specialty: string;
  approxPrice: number;
  coordinates?: { lat: number; lng: number };
}

const foodSpotSchema = new Schema<IFoodSpot>(
  {
    name: { type: String, required: true },
    city: { type: String, required: true },
    specialty: { type: String, required: true },
    approxPrice: { type: Number, required: true },
    coordinates: {
      lat: Number,
      lng: Number
    }
  },
  { timestamps: true }
);

export const FoodSpot = model<IFoodSpot>('FoodSpot', foodSpotSchema);

