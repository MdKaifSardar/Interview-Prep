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
  let cache = new Map<string, Promise<unknown>>();
  return {
    run<T>(key: string, fn: () => Promise<T> | T): Promise<T>{
      const existing = cache.get(key);
      if(existing){
        return existing as Promise<T>;
      }
      else{
        let promise = Promise.resolve().then(fn).finally(() => cache.delete(key));
        cache.set(key, promise);
        return promise;
      }
    }
  }
}

export function createIdempotencyMiddleware(
  store: Map<string, IdempotencyRecord> = new Map(),
): RequestHandler {
  const SAFE_METHODS = new Set(['GET', 'HEAD', 'OPTIONS']);
  // TODO
  return (req, res, next) => {
    const key = req.header('Idempotency-Key'); 
    if(SAFE_METHODS.has(req.method) || !key) return next();
    const existing = store.get(key);
    if(existing?.status === 'COMPLETED'){
      return res.status(existing.statusCode).json(existing.body)
    }
    if (existing?.status === 'IN_PROGRESS') {
      res.status(409).json({ error: 'Request already in progress' });
      return;
    }
    
    store.set(key, {status: "IN_PROGRESS"});
    const originalJson = res.json.bind(res);
    res.json = (body: any) => {
      store.set(key, {
        status: 'COMPLETED',
        statusCode: res.statusCode,
        body,
      });
      return originalJson(body);
    }
    res.on('close', () => {
      if(store.get(key)?.status === "IN_PROGRESS"){
        store.delete(key);
      }
    })
    next();
  }
}
