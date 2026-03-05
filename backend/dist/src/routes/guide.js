"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.guideRouter = void 0;
const express_1 = require("express");
const Guide_1 = require("../models/Guide");
exports.guideRouter = (0, express_1.Router)();
exports.guideRouter.get('/', async (req, res, next) => {
    try {
        const { city } = req.query;
        const query = {};
        if (city)
            query.city = city;
        const guides = await Guide_1.Guide.find(query);
        res.json(guides);
    }
    catch (err) {
        next(err);
    }
});
