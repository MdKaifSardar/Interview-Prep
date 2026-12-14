// solution.ts
import type { RequestHandler } from 'express';

export type RateLimitOptions = { maxRequests: number; windowMs: number };
type HitRecord = { count: number; resetTime: number };

export function createRateLimiter({ maxRequests, windowMs }: RateLimitOptions): RequestHandler {
  const hits = new Map<string, HitRecord>();

  return (req, res, next) => {
    const ip = req.ip || req.socket.remoteAddress || '127.0.0.1';
    const now = Date.now();

    let record = hits.get(ip);
    if (!record || now > record.resetTime) {
      record = { count: 1, resetTime: now + windowMs };
      hits.set(ip, record);
      return next();
    }

    if (record.count >= maxRequests) {
      const retryAfterSec = Math.ceil((record.resetTime - now) / 1000);
      res.setHeader('Retry-After', String(retryAfterSec));
      res.status(429).json({ error: 'Too many requests, please try again later.' });
      return;
    }

    record.count++;
    next();
  };
}
