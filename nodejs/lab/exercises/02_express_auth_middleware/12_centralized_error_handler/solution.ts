// solution.ts
import type { Request, Response, NextFunction } from 'express';

export type HandledError = Error & {
  statusCode?: number;
  isOperational?: boolean;
  details?: unknown;
  status?: number;
  body?: unknown;
};

type ErrorPayload = {
  status: 'fail' | 'error';
  message: string;
  requestId?: string;
  details?: unknown;
};

export function centralErrorHandler(
  err: HandledError,
  req: Request,
  res: Response,
  next: NextFunction,
): void {
  // 1. Guard against headers already sent (e.g. streaming responses)
  if (res.headersSent) {
    return next(err);
  }

  let statusCode = 500;
  let message = 'Internal server error';
  let isOperational = false;
  const details = err.details || undefined;

  // 2. Handle Body-Parser Malformed JSON SyntaxError
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    statusCode = 400;
    message = 'Malformed JSON payload';
    isOperational = true;
  } else if (err.isOperational) {
    // 3. Handle Custom Operational AppError
    statusCode = err.statusCode || 400;
    message = err.message;
    isOperational = true;
  }

  const payload: ErrorPayload = {
    status: statusCode >= 400 && statusCode < 500 ? 'fail' : 'error',
    message: isOperational ? message : 'Internal server error',
  };

  // 4. Attach request tracing ID if present (from requestIdMiddleware)
  if (req.id) {
    payload.requestId = req.id;
  }

  // 5. Attach validation details if present
  if (details) {
    payload.details = details;
  }

  res.status(statusCode).json(payload);
}
