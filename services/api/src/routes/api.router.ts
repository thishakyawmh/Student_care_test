import { Router } from 'express';
import { healthRouter } from './health.router.js';
import { userRouter } from './user.router.js';
import { schoolRouter } from './school.router.js';

export const apiRouter: Router = Router();

apiRouter.use('/health', healthRouter);
apiRouter.use('/users', userRouter);
apiRouter.use('/schools', schoolRouter);

