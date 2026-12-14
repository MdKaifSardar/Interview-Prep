// starter.ts
// req.user is declared in ../../../types/express.d.ts
import type { RequestHandler } from 'express';

/**
 * Express middleware restricting routes by role.
 */
export function requireRoles(...allowedRoles: string[]): RequestHandler {
  return (req, res, next) => {
    // TODO: Validate req.user.role against allowedRoles
    next();
  };
}
