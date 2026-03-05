"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.authRouter = void 0;
const express_1 = require("express");
const firebase_admin_1 = __importDefault(require("firebase-admin"));
const dotenv_1 = __importDefault(require("dotenv"));
const User_1 = require("../models/User");
dotenv_1.default.config();
if (!firebase_admin_1.default.apps.length && process.env.FIREBASE_SERVICE_ACCOUNT_KEY) {
    const serviceAccount = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT_KEY);
    firebase_admin_1.default.initializeApp({
        credential: firebase_admin_1.default.credential.cert(serviceAccount)
    });
}
exports.authRouter = (0, express_1.Router)();
exports.authRouter.post('/verify', async (req, res, next) => {
    try {
        const { idToken } = req.body;
        const decoded = await firebase_admin_1.default.auth().verifyIdToken(idToken);
        const user = await User_1.User.findOneAndUpdate({ firebaseUid: decoded.uid }, {
            firebaseUid: decoded.uid,
            email: decoded.email,
            name: decoded.name,
            photoUrl: decoded.picture
        }, { upsert: true, new: true });
        res.json({ user });
    }
    catch (err) {
        next(err);
    }
});
