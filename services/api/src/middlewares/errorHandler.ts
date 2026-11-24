import { Request, Response, NextFunction } from 'express';
import { ApiResponse } from '@student-care/shared-types';

export class AppError extends Error {
  public statusCode: number;
  public code: string;
  public details?: Record<string, unknown> | Array<unknown>;

  constructor(message: string, statusCode = 500, code = 'INTERNAL_ERROR', details?: Record<string, unknown> | Array<unknown>) {
    super(message);
    this.statusCode = statusCode;
    this.code = code;
    this.details = details;
    Object.setPrototypeOf(this, new.target.prototype);
  }
}

export const errorHandler = (
  err: Error | AppError,
  _req: Request,
  res: Response,
  _next: NextFunction
): void => {
  const isExpected = err instanceof AppError;
  const statusCode = isExpected ? err.statusCode : 500;
  const errorCode = isExpected ? err.code : 'INTERNAL_SERVER_ERROR';
  const errorMessage = isExpected ? err.message : 'An unexpected error occurred';

  if (!isExpected) {
    console.error('[API] Unhandled request error:', err);
  }

  const response: ApiResponse<null> = {
    success: false,
    error: {
      code: errorCode,
      message: errorMessage,
      ...(isExpected && err.details ? { details: err.details } : {}),
    },
  };

  res.status(statusCode).json(response);
};
