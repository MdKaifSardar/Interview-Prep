// solution.ts
import jwt from 'jsonwebtoken';
import type { RequestHandler } from 'express';

export function authenticateJwt(secret: string): RequestHandler {
  return (req, res, next) => {
    const authHeader = req.headers['authorization'];
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      res.status(401).json({ error: 'Authorization header missing or invalid' });
      return;
    }

    const token = authHeader.split(' ')[1];
    jwt.verify(token, secret, (err, decoded) => {
      // decoded is `string | JwtPayload | undefined` — we only accept object payloads
      if (err || !decoded || typeof decoded === 'string') {
        res.status(403).json({ error: 'Invalid or expired token' });
        return;
      }

      req.user = decoded;
      next();
    });
  };
}
