// starter.ts
import type { RequestHandler } from 'express';

export type RateLimitOptions = { maxRequests: number; windowMs: number };

/**
 * Creates an in-memory rate limiting middleware.
 */
export function createRateLimiter({ maxRequests, windowMs }: RateLimitOptions): RequestHandler {
  // TODO: Keep tracks of IP timestamps or hit counters
  return (req, res, next) => {
    next();
  };
}
