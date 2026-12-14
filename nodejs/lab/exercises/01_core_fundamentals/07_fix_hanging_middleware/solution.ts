// solution.ts
import type { RequestHandler } from 'express';

export function verifyApiKey(expectedKey: string): RequestHandler {
  return (req, res, next) => {
    const apiKey = req.headers['x-api-key'];

    if (!apiKey) {
      res.status(401).json({ error: 'API key required' });
      return;
    }

    if (apiKey !== expectedKey) {
      res.status(403).json({ error: 'Invalid API key' });
      return;
    }

    next();
  };
}
