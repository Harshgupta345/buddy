"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Hotel = void 0;
const mongoose_1 = require("mongoose");
const hotelSchema = new mongoose_1.Schema({
    name: { type: String, required: true },
    city: { type: String, required: true },
    pricePerNight: { type: Number, required: true },
    rating: { type: Number, default: 4.3 },
    distanceToCenterKm: { type: Number, default: 2 }
}, { timestamps: true });
exports.Hotel = (0, mongoose_1.model)('Hotel', hotelSchema);
