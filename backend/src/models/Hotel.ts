import { Schema, model, type Document } from 'mongoose';

export interface IHotel extends Document {
  name: string;
  city: string;
  pricePerNight: number;
  rating: number;
  distanceToCenterKm: number;
}

const hotelSchema = new Schema<IHotel>(
  {
    name: { type: String, required: true },
    city: { type: String, required: true },
    pricePerNight: { type: Number, required: true },
    rating: { type: Number, default: 4.3 },
    distanceToCenterKm: { type: Number, default: 2 }
  },
  { timestamps: true }
);

export const Hotel = model<IHotel>('Hotel', hotelSchema);

