function createSingleFlight() {
  const inFlight = new Map();

  return {
    run(key, fn) {
      if (inFlight.has(key)) {
        return inFlight.get(key);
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

function createIdempotencyMiddleware(store = new Map()) {
  const SAFE_METHODS = new Set(['GET', 'HEAD', 'OPTIONS']);

  return (req, res, next) => {
    if (SAFE_METHODS.has(req.method)) return next();

    const key = req.get('Idempotency-Key');
    if (!key) return next();

    const existing = store.get(key);
    if (existing) {
      if (existing.status === 'COMPLETED') {
        return res.status(existing.statusCode).json(existing.body);
      }
      return res.status(409).json({
        error: 'Request with this Idempotency-Key is already in progress',
      });
    }

    store.set(key, { status: 'IN_PROGRESS' });
    let completed = false;
    const origJson = res.json.bind(res);

    res.json = (body) => {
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

module.exports = { createSingleFlight, createIdempotencyMiddleware };
