// starter.ts
// req.user is declared in ../../../types/express.d.ts
import type { RequestHandler } from "express";

/**
 * Express middleware restricting routes by role.
 */
export function requireRoles(...allowedRoles: string[]): RequestHandler {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        error: "user not found",
      });
    }

    let role = req.user.role;

    if (allowedRoles.includes(role)) {
      next();
    } else {
      return res.status(403).json({
        success: false,
        error: "user is not authorised to access this route",
      });
    }
  };
}
