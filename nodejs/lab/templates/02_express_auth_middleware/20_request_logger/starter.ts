// starter.ts
import type { RequestHandler } from 'express';

export type LogData = { method: string; url: string; status: number; durationMs: number };

/**
 * Creates a request logger middleware.
 */
export function createRequestLogger(logFn: (logData: LogData) => void): RequestHandler {
  return (req, res, next) => {
    // TODO: Record start time and listen for 'finish'
    next();
  };
}
