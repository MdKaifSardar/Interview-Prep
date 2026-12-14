// starter.ts
import type { RequestHandler } from 'express';
import type { ZodSchema } from 'zod';

/**
 * Express middleware factory validating req.body against a Zod schema.
 */
export function validateBody(schema: ZodSchema): RequestHandler {
  return (req, res, next) => {
    // TODO: Use schema.safeParse(req.body)
    next();
  };
}
