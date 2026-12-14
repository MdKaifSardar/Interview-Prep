// starter.ts
import type { RequestHandler } from 'express';

export type SingleFlight = {
  /** Concurrent calls with the same key share one in-flight promise. */
  run<T>(key: string, fn: () => Promise<T> | T): Promise<T>;
};

/**
 * Discriminated union: `status` tells TS which fields exist.
 * After `if (record.status === 'COMPLETED')`, TS knows statusCode and body are there.
 */
export type IdempotencyRecord =
  | { status: 'IN_PROGRESS' }
  | { status: 'COMPLETED'; statusCode: number; body: unknown };

export function createSingleFlight(): SingleFlight {
  // TODO
  throw new Error('Not implemented');
}

export function createIdempotencyMiddleware(
  store: Map<string, IdempotencyRecord> = new Map(),
): RequestHandler {
  // TODO
  throw new Error('Not implemented');
}
