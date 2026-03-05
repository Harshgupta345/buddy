"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BuddyProfile = void 0;
const mongoose_1 = require("mongoose");
const buddyProfileSchema = new mongoose_1.Schema({
    user: { type: mongoose_1.Schema.Types.ObjectId, ref: 'User', required: true },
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
}, { timestamps: true });
exports.BuddyProfile = (0, mongoose_1.model)('BuddyProfile', buddyProfileSchema);
