import { Router } from 'express';
import { Hotel } from '../models/Hotel';

export const hotelRouter = Router();

hotelRouter.get('/', async (req, res, next) => {
  try {
    const { city, minPrice, maxPrice } = req.query;
    const query: any = {};
    if (city) query.city = city;
    if (minPrice || maxPrice) {
      query.pricePerNight = {};
      if (minPrice) query.pricePerNight.$gte = Number(minPrice);
      if (maxPrice) query.pricePerNight.$lte = Number(maxPrice);
    }
    const hotels = await Hotel.find(query);
    res.json(hotels);
  } catch (err) {
    next(err);
  }
});

