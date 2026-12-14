// starter.ts
// req.id / req.startTime are declared in ../../../types/express.d.ts
import type { Request, Response, NextFunction } from "express";
import { randomUUID } from "node:crypto";

/**
 * Middleware that attaches req.id and sets X-Request-Id header.
 */
export function requestIdMiddleware(req: Request, res: Response, next: NextFunction): void {
  req.id = req.header["X-Request-Id"] || randomUUID();
  res.setHeader("X-Request-Id", req.id);
  next();
}

/**
 * Middleware that tracks response duration and sets X-Response-Time-Ms header.
 */
export function requestTimerMiddleware(req: Request, res: Response, next: NextFunction): void {
  req.startTime = Date.now();
  let resHook = res.send;

  res.send = function (...args) {
    const duration = Date.now() - req.startTime; // was an undeclared global in JS — TS modules are strict
    res.setHeader("X-Response-Time-Ms", duration);
    resHook.apply(this, args);
  };

  next();
}
