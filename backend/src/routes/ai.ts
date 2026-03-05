import { Router } from 'express';
import { cachedChatCompletion } from '../services/aiService';

export const aiRouter = Router();

aiRouter.post('/chat', async (req, res, next) => {
  try {
    const { messages } = req.body as { messages: any[] };
    const content = await cachedChatCompletion(
      `chat:${JSON.stringify(messages)}`,
      messages
    );
    res.json({ content });
  } catch (err) {
    next(err);
  }
});

aiRouter.post('/itinerary', async (req, res, next) => {
  try {
    const { city, budget, days, language = 'en' } = req.body as {
      city: string;
      budget: number;
      days: number;
      language?: 'en' | 'hi';
    };

    const systemPrompt =
      language === 'hi'
        ? 'आप एक स्मार्ट यात्रा प्लानर हैं...'
        : 'You are a smart travel planner for Indian and global cities. Return a structured JSON plan with days, optimal routes, entry fees, travel costs, street food with prices, hotels and time recommendations.';

    const userPrompt = `City: ${city}, Budget: ${budget}, Days: ${days}. Plan a detailed day-wise trip.`;

    const content = await cachedChatCompletion(
      `itinerary:${city}:${budget}:${days}:${language}`,
      [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userPrompt }
      ]
    );

    res.json({ plan: content });
  } catch (err) {
    next(err);
  }
});

