import { Schema, model, type Document } from 'mongoose';

export interface IUser extends Document {
  firebaseUid: string;
  email: string;
  name?: string;
  photoUrl?: string;
  language: 'en' | 'hi';
  createdAt: Date;
}

const userSchema = new Schema<IUser>(
  {
    firebaseUid: { type: String, required: true, unique: true },
    email: { type: String, required: true, unique: true },
    name: String,
    photoUrl: String,
    language: { type: String, enum: ['en', 'hi'], default: 'en' }
  },
  { timestamps: { createdAt: true, updatedAt: true } }
);

export const User = model<IUser>('User', userSchema);

