// starter.ts
// req.id / req.startTime are declared in ../../../types/express.d.ts
import type { Request, Response, NextFunction } from 'express';

/**
 * Middleware that attaches req.id and sets X-Request-Id header.
 */
export function requestIdMiddleware(req: Request, res: Response, next: NextFunction): void {
  // TODO
  next();
}

/**
 * Middleware that tracks response duration and sets X-Response-Time-Ms header.
 */
export function requestTimerMiddleware(req: Request, res: Response, next: NextFunction): void {
  // TODO
  next();
}
