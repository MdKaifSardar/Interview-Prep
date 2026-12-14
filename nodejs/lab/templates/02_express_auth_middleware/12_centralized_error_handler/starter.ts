// starter.ts
import type { Request, Response, NextFunction } from 'express';

/** The shapes of error this handler knows how to read. */
export type HandledError = Error & {
  statusCode?: number;     // AppError-style operational errors
  isOperational?: boolean;
  details?: unknown;       // validation details
  status?: number;         // body-parser SyntaxError
  body?: unknown;
};

/**
 * 4-argument error handling middleware.
 */
export function centralErrorHandler(
  err: HandledError,
  req: Request,
  res: Response,
  next: NextFunction,
): void {
  // TODO: Check err.isOperational, return appropriate status code and formatted JSON
}
