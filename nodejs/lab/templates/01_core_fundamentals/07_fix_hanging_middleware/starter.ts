// starter.ts
import type { RequestHandler } from 'express';

export function verifyApiKey(expectedKey: string): RequestHandler {
  return (req, res, next) => {
    // (TS caught this: it was an undeclared implicit global `apiKey = ...` in the JS version)
    const apiKey = req.headers["x-api-key"];
    if (!apiKey) {
      return res.status(401).json({
        success: false,
        error: "api key not found",
      });
    } else if (apiKey !== expectedKey) {
      return res.status(403).json({
        success: true,
        message: "api key does not match",
      });
    }
    next();
  };
}
