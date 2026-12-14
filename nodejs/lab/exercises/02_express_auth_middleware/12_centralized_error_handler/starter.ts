// starter.ts
import type { Request, Response, NextFunction } from "express";

/** The shapes of error this handler knows how to read. */
export type HandledError = Error & {
  statusCode?: number;     // AppError-style operational errors
  isOperational?: boolean;
  details?: unknown;       // validation details
  status?: number;         // body-parser SyntaxError
  body?: unknown;
};

type ErrorPayload = {
  status: "fail" | "error";
  message: string;
  requestId?: string;
  details?: unknown;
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
  // 1. Guard against headers already sent
  if (res.headersSent) {
    return next(err);
  }

  let statusCode = 500;
  let message = "internal server error, please wait";
  let isOperational = false;
  let details = err.details || undefined;

  // 2. Handle malformed JSON body
  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    message = "Malformed JSON payload";
    statusCode = 400;
    isOperational = true;
  } else if (err.isOperational) {
    statusCode = err.statusCode || 400;
    message = err.message;
    isOperational = true;
  }

  const status = statusCode >= 400 && statusCode < 500 ? "fail" : "error";

  const payload: ErrorPayload = {
    status,
    message: isOperational ? message : "Internal server error",
  };

  if (req.id) {
    payload.requestId = req.id;
  }

  if (details) {
    payload.details = details;
  }

  res.status(statusCode).json(payload);
}
