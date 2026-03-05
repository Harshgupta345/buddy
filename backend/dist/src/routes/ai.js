"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.aiRouter = void 0;
const express_1 = require("express");
const aiService_1 = require("../services/aiService");
exports.aiRouter = (0, express_1.Router)();
exports.aiRouter.post('/chat', async (req, res, next) => {
    try {
        const { messages } = req.body;
        const content = await (0, aiService_1.cachedChatCompletion)(`chat:${JSON.stringify(messages)}`, messages);
        res.json({ content });
    }
    catch (err) {
        next(err);
    }
});
exports.aiRouter.post('/itinerary', async (req, res, next) => {
    try {
        const { city, budget, days, language = 'en' } = req.body;
        const systemPrompt = language === 'hi'
            ? 'आप एक स्मार्ट यात्रा प्लानर हैं...'
            : 'You are a smart travel planner for Indian and global cities. Return a structured JSON plan with days, optimal routes, entry fees, travel costs, street food with prices, hotels and time recommendations.';
        const userPrompt = `City: ${city}, Budget: ${budget}, Days: ${days}. Plan a detailed day-wise trip.`;
        const content = await (0, aiService_1.cachedChatCompletion)(`itinerary:${city}:${budget}:${days}:${language}`, [
            { role: 'system', content: systemPrompt },
            { role: 'user', content: userPrompt }
        ]);
        res.json({ plan: content });
    }
    catch (err) {
        next(err);
    }
});
