"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.hotelRouter = void 0;
const express_1 = require("express");
const Hotel_1 = require("../models/Hotel");
exports.hotelRouter = (0, express_1.Router)();
exports.hotelRouter.get('/', async (req, res, next) => {
    try {
        const { city, minPrice, maxPrice } = req.query;
        const query = {};
        if (city)
            query.city = city;
        if (minPrice || maxPrice) {
            query.pricePerNight = {};
            if (minPrice)
                query.pricePerNight.$gte = Number(minPrice);
            if (maxPrice)
                query.pricePerNight.$lte = Number(maxPrice);
        }
        const hotels = await Hotel_1.Hotel.find(query);
        res.json(hotels);
    }
    catch (err) {
        next(err);
    }
});
