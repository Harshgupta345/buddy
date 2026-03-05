"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.buddyRouter = void 0;
const express_1 = require("express");
const BuddyProfile_1 = require("../models/BuddyProfile");
exports.buddyRouter = (0, express_1.Router)();
exports.buddyRouter.post('/profile', async (req, res, next) => {
    try {
        const { userId, budgetRange, travelDates, interests, preferredCity, languages } = req.body;
        const profile = await BuddyProfile_1.BuddyProfile.findOneAndUpdate({ user: userId }, { budgetRange, travelDates, interests, preferredCity, languages }, { upsert: true, new: true });
        res.json(profile);
    }
    catch (err) {
        next(err);
    }
});
exports.buddyRouter.get('/matches/:userId', async (req, res, next) => {
    try {
        const me = await BuddyProfile_1.BuddyProfile.findOne({ user: req.params.userId });
        if (!me)
            return res.status(404).json({ error: 'Profile not found' });
        const others = await BuddyProfile_1.BuddyProfile.find({
            _id: { $ne: me._id },
            preferredCity: me.preferredCity
        });
        const scored = others.map((other) => {
            let score = 0;
            const sharedInterests = other.interests.filter((i) => me.interests.includes(i));
            score += sharedInterests.length * 10;
            if (other.budgetRange.min <= me.budgetRange.max)
                score += 15;
            return { profile: other, score };
        });
        scored.sort((a, b) => b.score - a.score);
        res.json(scored.map((s) => ({
            profile: s.profile,
            matchPercentage: Math.min(100, s.score)
        })));
    }
    catch (err) {
        next(err);
    }
});
