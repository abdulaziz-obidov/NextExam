import type { Request, Response, NextFunction } from 'express';
import { logger } from '../config/logger.js';

interface HttpError extends Error {
  status?: number;
}

function isHttpError(err: unknown): err is HttpError {
  return err instanceof Error;
}

export function errorHandler(err: unknown, _req: Request, res: Response, next: NextFunction) {
  void next;
  logger.error('Unhandled error', { err });
  const status = isHttpError(err) && typeof err.status === 'number' ? err.status : 500;
  const message = isHttpError(err) ? err.message : 'Internal Server Error';
  res.status(status).json({ success: false, error: message });
}
