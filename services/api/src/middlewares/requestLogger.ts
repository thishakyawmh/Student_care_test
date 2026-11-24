import { Request, Response, NextFunction } from 'express';

export const requestLogger = (req: Request, res: Response, next: NextFunction): void => {
  const start = Date.now();
  res.on('finish', () => {
    const duration = Date.now() - start;
    // Do not log query strings; they may contain identifiers or credentials.
    console.log(`[API] ${req.method} ${req.path} -> ${res.statusCode} (${duration}ms)`);
  });
  next();
};
