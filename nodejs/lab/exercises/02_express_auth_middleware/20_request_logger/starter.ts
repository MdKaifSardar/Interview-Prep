// starter.ts
import type { RequestHandler } from "express";

export type LogData = { method: string; url: string; status: number; durationMs: number };

// (undeclared globals from the JS version are declared with const here — TS modules are strict)
export function createRequestLogger(logFn: (logData: LogData) => void): RequestHandler {
  return (req, res, next) => {
    const startTime = Date.now();

    res.on("finished", () => {
      const duration = Date.now() - startTime;
      logFn({
        method: req.method,
        url: req.originalUrl || req.url,
        status: res.statusCode,
        duration,
      });
    });

    next();
  };
}
