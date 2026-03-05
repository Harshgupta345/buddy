"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.foodRouter = void 0;
const express_1 = require("express");
const FoodSpot_1 = require("../models/FoodSpot");
exports.foodRouter = (0, express_1.Router)();
exports.foodRouter.get('/', async (req, res, next) => {
    try {
        const { city } = req.query;
        const query = {};
        if (city)
            query.city = city;
        const spots = await FoodSpot_1.FoodSpot.find(query);
        res.json(spots);
    }
    catch (err) {
        next(err);
    }
});
