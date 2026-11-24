import { createApp } from './app.js';
import { config, validateConfig } from './config/index.js';

validateConfig();
const app = createApp();

const server = app.listen(config.port, () => {
  console.log(`[Student Care API] Running on http://localhost:${config.port}`);
  console.log(`[Student Care API] Environment: ${config.nodeEnv}`);
  console.log(`[Student Care API] Health check available at: http://localhost:${config.port}/health`);
});

// Graceful shutdown
const shutdown = (signal: string) => {
  console.log(`[Student Care API] Received ${signal}. Shutting down gracefully...`);
  server.close(() => {
    console.log('[Student Care API] Closed out remaining connections.');
    process.exit(0);
  });
};

process.on('SIGTERM', () => shutdown('SIGTERM'));
process.on('SIGINT', () => shutdown('SIGINT'));

