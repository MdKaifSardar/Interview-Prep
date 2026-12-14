// starter.ts
import type { Request, Response, NextFunction, RequestHandler } from 'express';

/** An async route handler: it may reject, and Express 4 won't catch that on its own. */
export type AsyncRouteHandler = (req: Request, res: Response, next: NextFunction) => Promise<unknown>;

export function asyncHandler(fn: AsyncRouteHandler): RequestHandler {
  // TODO: return a handler that runs fn and forwards any rejection to next()
  throw new Error('Not implemented');
}
