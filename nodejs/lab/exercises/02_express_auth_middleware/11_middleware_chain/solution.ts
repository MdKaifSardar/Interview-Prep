// solution.ts
import type { Request, Response, NextFunction } from 'express';
import { randomUUID } from 'node:crypto';

export function requestIdMiddleware(req: Request, res: Response, next: NextFunction): void {
  const reqId = req.header('x-request-id') || randomUUID();
  req.id = reqId;
  res.setHeader('X-Request-Id', reqId);
  next();
}

export function requestTimerMiddleware(req: Request, res: Response, next: NextFunction): void {
  const start = Date.now();
  req.startTime = start;

  // Wrap res.send so the header is set right before the body goes out
  const originalSend = res.send;
  res.send = function (this: Response, body?: unknown) {
    const elapsed = Date.now() - start;
    res.setHeader('X-Response-Time-Ms', String(elapsed));
    return originalSend.call(this, body);
  };

  next();
}
