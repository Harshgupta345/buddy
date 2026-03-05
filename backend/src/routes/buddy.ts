import { Router } from 'express';
import { BuddyProfile } from '../models/BuddyProfile';

export const buddyRouter = Router();

buddyRouter.post('/profile', async (req, res, next) => {
  try {
    const { userId, budgetRange, travelDates, interests, preferredCity, languages } =
      req.body;

    const profile = await BuddyProfile.findOneAndUpdate(
      { user: userId },
      { budgetRange, travelDates, interests, preferredCity, languages },
      { upsert: true, new: true }
    );

    res.json(profile);
  } catch (err) {
    next(err);
  }
});

buddyRouter.get('/matches/:userId', async (req, res, next) => {
  try {
    const me = await BuddyProfile.findOne({ user: req.params.userId });
    if (!me) return res.status(404).json({ error: 'Profile not found' });

    const others = await BuddyProfile.find({
      _id: { $ne: me._id },
      preferredCity: me.preferredCity
    });

    const scored = others.map((other) => {
      let score = 0;
      const sharedInterests = other.interests.filter((i) =>
        me.interests.includes(i)
      );
      score += sharedInterests.length * 10;
      if (other.budgetRange.min <= me.budgetRange.max) score += 15;
      return { profile: other, score };
    });

    scored.sort((a, b) => b.score - a.score);

    res.json(
      scored.map((s) => ({
        profile: s.profile,
        matchPercentage: Math.min(100, s.score)
      }))
    );
  } catch (err) {
    next(err);
  }
});

