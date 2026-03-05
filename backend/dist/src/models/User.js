"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.User = void 0;
const mongoose_1 = require("mongoose");
const userSchema = new mongoose_1.Schema({
    firebaseUid: { type: String, required: true, unique: true },
    email: { type: String, required: true, unique: true },
    name: String,
    photoUrl: String,
    language: { type: String, enum: ['en', 'hi'], default: 'en' }
}, { timestamps: { createdAt: true, updatedAt: true } });
exports.User = (0, mongoose_1.model)('User', userSchema);
