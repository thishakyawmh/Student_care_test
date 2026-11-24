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
  app.use(express.json({ limit: "32kb" }));
  app.use(requestLogger);

  // Health endpoint directly at /health as required
  app.use('/health', healthRouter);

  // The current API returns mock in-memory data and has no authentication.
  // Never expose those routes in a production deployment.
  if (config.nodeEnv === "production") {
    app.use("/api/v1", (_req, res) => {
      res.status(503).json({
        success: false,
        error: "The experimental API is disabled in production until authentication and persistence are implemented.",
      });
    });
  } else {
    app.use("/api/v1", apiRouter);
  }

  // Centralized Error Handling
  app.use(errorHandler);

  return app;
};

