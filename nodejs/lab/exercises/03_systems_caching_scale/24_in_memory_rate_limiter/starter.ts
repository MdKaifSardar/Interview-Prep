// starter.ts
import type { RequestHandler } from 'express';

export type RateLimitOptions = { maxRequests: number; windowMs: number };
type DeviceRecord = { lastExTime: number; count: number };

/**
 * Creates an in-memory rate limiting middleware.
 */
export function createRateLimiter({ maxRequests, windowMs }: RateLimitOptions): RequestHandler {
  // TODO: Keep tracks of IP timestamps or hit counters
  let limiterMap = new Map<string, DeviceRecord>();
  return (req, res, next) => {
    const deviceIp = req.ip || '127.0.0.1';
    if(limiterMap.has(deviceIp)){
      let deviceIns = limiterMap.get(deviceIp)!;
      let lastExecTime = deviceIns.lastExTime;
      let reqCount = deviceIns.count;
      if(Date.now() - lastExecTime >= windowMs){
        deviceIns.count = 1;
        deviceIns.lastExTime = Date.now();
        return next();
      }
      if(Date.now() - lastExecTime < windowMs && reqCount < maxRequests){
        deviceIns.count++;
        deviceIns.lastExTime = Date.now();
        return next();
      }else{
        return res.status(429).json({
          success: false,
          error: "Too many requests, please try again later."
        })
      }
    }
    else{
      limiterMap.set(deviceIp, {
        lastExTime: Date.now(),
        count: 1
      })
      return next();
    }
  };
}
