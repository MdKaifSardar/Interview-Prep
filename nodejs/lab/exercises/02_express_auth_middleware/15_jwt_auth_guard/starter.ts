// starter.ts
// req.user is declared in ../../../types/express.d.ts
import jwt from "jsonwebtoken";
import type { RequestHandler } from "express";

/**
 * Creates JWT authentication middleware.
 */
export function authenticateJwt(secret: string): RequestHandler {
  return (req, res, next) => {
    let authHeader = req.headers["authorization"];
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        success: false,
        error: "Authorization header missing or invalid",
      });
    }

    let token = authHeader.split(" ")[1];
    jwt.verify(token, secret, (err, decoded) => {
      if (decoded) {
        req.user = decoded;
        next();
      } else if (err) {
        return res.status(403).json({
          success: false,
          error: "Invalid or expired token",
        });
      }
    });
  };
}
