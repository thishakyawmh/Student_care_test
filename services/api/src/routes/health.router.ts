import { Router, Request, Response } from 'express';
import { ApiResponse, HealthCheckResponse } from '@student-care/shared-types';
import { config } from '../config/index.js';

export const healthRouter: Router = Router();

const startTime = Date.now();

healthRouter.get('/', (_req: Request, res: Response) => {
  const healthData: HealthCheckResponse = {
    status: 'ok',
    timestamp: new Date().toISOString(),
    uptimeSeconds: Math.floor((Date.now() - startTime) / 1000),
    environment: config.nodeEnv,
    version: '0.1.0',
    service: 'student-care-api',
  };

  const response: ApiResponse<HealthCheckResponse> = {
    success: true,
    data: healthData,
  };

  res.status(200).json(response);
});

