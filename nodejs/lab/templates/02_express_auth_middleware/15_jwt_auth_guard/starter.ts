// starter.ts
// req.user is declared in ../../../types/express.d.ts
import jwt from 'jsonwebtoken';
import type { RequestHandler } from 'express';

/**
 * Creates JWT authentication middleware.
 */
export function authenticateJwt(secret: string): RequestHandler {
  return (req, res, next) => {
    // TODO: Extract token, verify, attach req.user
    // (jwt.verify gives `string | JwtPayload` — narrow it before assigning to req.user)
    next();
  };
}
