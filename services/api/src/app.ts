import express, { Express } from 'express';
import cors from 'cors';
import { config } from './config/index.js';
import { requestLogger } from './middlewares/requestLogger.js';
import { errorHandler } from './middlewares/errorHandler.js';
import { healthRouter } from './routes/health.router.js';
import { apiRouter } from './routes/api.router.js';

export const createApp = (): Express => {
  const app = express();

  // Basic Middlewares
  app.use(cors({ origin: config.corsOrigin }));
  app.use(express.json({ limit: '1mb' }));
  app.use(requestLogger);

  // Health endpoint directly at /health as required
  app.use('/health', healthRouter);

  // API router for versioned routes
  app.use('/api/v1', apiRouter);

  // Centralized Error Handling
  app.use(errorHandler);

  return app;
};

