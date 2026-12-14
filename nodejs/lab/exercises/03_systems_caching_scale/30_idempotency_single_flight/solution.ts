// solution.ts
import type { RequestHandler } from 'express';

export type SingleFlight = {
  run<T>(key: string, fn: () => Promise<T> | T): Promise<T>;
};

export type IdempotencyRecord =
  | { status: 'IN_PROGRESS' }
  | { status: 'COMPLETED'; statusCode: number; body: unknown };

export function createSingleFlight(): SingleFlight {
  // One map holds promises of different T — store as unknown, cast back on read
  const inFlight = new Map<string, Promise<unknown>>();

  return {
    run<T>(key: string, fn: () => Promise<T> | T): Promise<T> {
      const existing = inFlight.get(key);
      if (existing) {
        return existing as Promise<T>;
      }

      const promise = Promise.resolve()
        .then(() => fn())
        .finally(() => {
          inFlight.delete(key);
        });

      inFlight.set(key, promise);
      return promise;
    },
  };
}

export function createIdempotencyMiddleware(
  store: Map<string, IdempotencyRecord> = new Map(),
): RequestHandler {
  const SAFE_METHODS = new Set(['GET', 'HEAD', 'OPTIONS']);

  return (req, res, next) => {
    if (SAFE_METHODS.has(req.method)) return next();

    const key = req.get('Idempotency-Key');
    if (!key) return next();

    const existing = store.get(key);
    if (existing) {
      if (existing.status === 'COMPLETED') {
        // narrowed: statusCode + body are available here
        res.status(existing.statusCode).json(existing.body);
        return;
      }
      res.status(409).json({
        error: 'Request with this Idempotency-Key is already in progress',
      });
      return;
    }

    store.set(key, { status: 'IN_PROGRESS' });
    let completed = false;
    const origJson = res.json.bind(res);

    res.json = (body?: unknown) => {
      completed = true;
      store.set(key, {
        status: 'COMPLETED',
        statusCode: res.statusCode,
        body,
      });
      return origJson(body);
    };

    res.once('close', () => {
      if (!completed && store.get(key)?.status === 'IN_PROGRESS') {
        store.delete(key);
      }
    });

    next();
  };
}
