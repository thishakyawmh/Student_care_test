import express, { Express } from 'express';
import cors from 'cors';
import { config } from './config/index.js';
import { requestLogger } from './middlewares/requestLogger.js';
import { errorHandler } from './middlewares/errorHandler.js';
import { healthRouter } from './routes/health.router.js';
import { apiRouter } from './routes/api.router.js';

export const createApp = (): Express => {
  const app = express();

  app.disable('x-powered-by');
  app.use(cors({ origin: config.corsOrigin }));
  app.use(express.json({ limit: '64kb' }));
  app.use(requestLogger);

  app.use('/health', healthRouter);

  if (config.nodeEnv === 'production') {
    // All versioned routes currently serve in-memory demonstration data.
    // Keep them unavailable in production until real authentication,
    // authorization, persistence, and tenant isolation are implemented.
    app.use('/api/v1', (_req, res) => {
      res.status(503).json({
        success: false,
        error: {
          code: 'MOCK_API_DISABLED',
          message: 'The experimental mock API is disabled in production.',
        },
      });
    });
  } else {
    app.use('/api/v1', apiRouter);
  }

  app.use(errorHandler);
  return app;
};
