import { Router } from 'express';
import { FoodSpot } from '../models/FoodSpot';

export const foodRouter = Router();

foodRouter.get('/', async (req, res, next) => {
  try {
    const { city } = req.query;
    const query: any = {};
    if (city) query.city = city;
    const spots = await FoodSpot.find(query);
    res.json(spots);
  } catch (err) {
    next(err);
  }
});

