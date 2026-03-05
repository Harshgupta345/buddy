import { Router } from 'express';
import { Guide } from '../models/Guide';

export const guideRouter = Router();

guideRouter.get('/', async (req, res, next) => {
  try {
    const { city } = req.query;
    const query: any = {};
    if (city) query.city = city;
    const guides = await Guide.find(query);
    res.json(guides);
  } catch (err) {
    next(err);
  }
});

