// starter.ts
import type { RequestHandler } from 'express';

export type CorsOptions = {
  origin?: string | string[];
  methods?: string[];
  headers?: string[];
  credentials?: boolean;
};

/**
 * Creates custom CORS middleware.
 */
export function createCorsMiddleware(options: CorsOptions = {}): RequestHandler {
  return (req, res, next) => {
    // TODO: Set headers and intercept OPTIONS
    next();
  };
}
