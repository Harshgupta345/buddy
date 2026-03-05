"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FoodSpot = void 0;
const mongoose_1 = require("mongoose");
const foodSpotSchema = new mongoose_1.Schema({
    name: { type: String, required: true },
    city: { type: String, required: true },
    specialty: { type: String, required: true },
    approxPrice: { type: Number, required: true },
    coordinates: {
        lat: Number,
        lng: Number
    }
}, { timestamps: true });
exports.FoodSpot = (0, mongoose_1.model)('FoodSpot', foodSpotSchema);
