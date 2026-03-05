"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.itineraryRouter = void 0;
const express_1 = require("express");
const axios_1 = __importDefault(require("axios"));
const aiService_1 = require("../services/aiService");
exports.itineraryRouter = (0, express_1.Router)();
exports.itineraryRouter.post('/plan', async (req, res, next) => {
    try {
        const { city, budget, days } = req.body;
        const weatherApiKey = process.env.WEATHER_API_KEY;
        let weatherInfo = null;
        if (weatherApiKey) {
            try {
                const weatherResp = await axios_1.default.get(`https://api.openweathermap.org/data/2.5/weather`, {
                    params: { q: city, appid: weatherApiKey, units: 'metric' }
                });
                weatherInfo = weatherResp.data;
            }
            catch {
                // ignore weather errors
            }
        }
        const systemPrompt = 'You are an expert travel planner. Given a city, budget and number of days, produce a detailed JSON itinerary with day-wise plan, optimal routes, entry fees, transport cost, street food with prices, hotel suggestions, and time recommendations. Include keys: days[], budgetSummary, tips.';
        const userPrompt = `City: ${city}, Budget: ${budget}, Days: ${days}, Weather: ${weatherInfo?.weather?.[0]?.description || 'unknown'}`;
        const content = await (0, aiService_1.cachedChatCompletion)(`itinerary-v2:${city}:${budget}:${days}`, [
            { role: 'system', content: systemPrompt },
            { role: 'user', content: userPrompt }
        ]);
        res.json({ plan: content });
    }
    catch (err) {
        next(err);
    }
});
