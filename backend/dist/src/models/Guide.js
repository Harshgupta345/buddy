"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Guide = void 0;
const mongoose_1 = require("mongoose");
const guideSchema = new mongoose_1.Schema({
    name: { type: String, required: true },
    city: { type: String, required: true },
    pricePerDay: { type: Number, required: true },
    rating: { type: Number, default: 4.5 },
    languages: [{ type: String }],
    verified: { type: Boolean, default: true }
}, { timestamps: true });
exports.Guide = (0, mongoose_1.model)('Guide', guideSchema);
