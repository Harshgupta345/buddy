import { Router } from 'express';
import { authRouter } from './auth';
import { itineraryRouter } from './itinerary';
import { buddyRouter } from './buddy';
import { expenseRouter } from './expense';
import { guideRouter } from './guide';
import { foodRouter } from './food';
import { hotelRouter } from './hotel';
import { aiRouter } from './ai';

export const apiRouter = Router();

apiRouter.use('/auth', authRouter);
apiRouter.use('/itineraries', itineraryRouter);
apiRouter.use('/buddies', buddyRouter);
apiRouter.use('/expenses', expenseRouter);
apiRouter.use('/guides', guideRouter);
apiRouter.use('/food', foodRouter);
apiRouter.use('/hotels', hotelRouter);
apiRouter.use('/ai', aiRouter);

