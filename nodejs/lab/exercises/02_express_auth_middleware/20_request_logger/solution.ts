// solution.ts
import type { RequestHandler } from 'express';

export type LogData = { method: string; url: string; status: number; durationMs: number };

export function createRequestLogger(logFn: (logData: LogData) => void): RequestHandler {
  return (req, res, next) => {
    const start = Date.now();

    res.on('finish', () => {
      const durationMs = Date.now() - start;
      logFn({
        method: req.method,
        url: req.originalUrl || req.url,
        status: res.statusCode,
        durationMs,
      });
    });

    next();
  };
}
