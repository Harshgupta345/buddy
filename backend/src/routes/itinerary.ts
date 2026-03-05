import { Router } from 'express';
import axios from 'axios';
import { cachedChatCompletion } from '../services/aiService';

export const itineraryRouter = Router();

itineraryRouter.post('/plan', async (req, res, next) => {
  try {
    const { city, budget, days } = req.body as {
      city: string;
      budget: number;
      days: number;
    };

    const weatherApiKey = process.env.WEATHER_API_KEY;
    let weatherInfo: any = null;
    if (weatherApiKey) {
      try {
        const weatherResp = await axios.get(
          `https://api.openweathermap.org/data/2.5/weather`,
          {
            params: { q: city, appid: weatherApiKey, units: 'metric' }
          }
        );
        weatherInfo = weatherResp.data;
      } catch {
        // ignore weather errors
      }
    }

    const systemPrompt =
      'You are an expert travel planner. Given a city, budget and number of days, produce a detailed JSON itinerary with day-wise plan, optimal routes, entry fees, transport cost, street food with prices, hotel suggestions, and time recommendations. Include keys: days[], budgetSummary, tips.';

    const userPrompt = `City: ${city}, Budget: ${budget}, Days: ${days}, Weather: ${weatherInfo?.weather?.[0]?.description || 'unknown'}`;

    const content = await cachedChatCompletion(
      `itinerary-v2:${city}:${budget}:${days}`,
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

