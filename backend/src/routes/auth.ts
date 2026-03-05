import { Router } from 'express';
import admin from 'firebase-admin';
import dotenv from 'dotenv';
import { User } from '../models/User';

dotenv.config();

if (!admin.apps.length && process.env.FIREBASE_SERVICE_ACCOUNT_KEY) {
  const serviceAccount = JSON.parse(
    process.env.FIREBASE_SERVICE_ACCOUNT_KEY as string
  );
  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount)
  });
}

export const authRouter = Router();

authRouter.post('/verify', async (req, res, next) => {
  try {
    const { idToken } = req.body as { idToken: string };
    const decoded = await admin.auth().verifyIdToken(idToken);

    const user = await User.findOneAndUpdate(
      { firebaseUid: decoded.uid },
      {
        firebaseUid: decoded.uid,
        email: decoded.email,
        name: decoded.name,
        photoUrl: decoded.picture
      },
      { upsert: true, new: true }
    );

    res.json({ user });
  } catch (err) {
    next(err);
  }
});

