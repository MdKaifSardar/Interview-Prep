const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function withTimeout(fn, timeoutMs) {
  const controller = new AbortController();
  let timerId;

  const timeoutPromise = new Promise((_, reject) => {
    timerId = setTimeout(() => {
      controller.abort();
      const err = new Error(`Operation timed out after ${timeoutMs}ms`);
      err.name = 'TimeoutError';
      reject(err);
    }, timeoutMs);
  });

  try {
    return await Promise.race([Promise.resolve().then(() => fn(controller.signal)), timeoutPromise]);
  } finally {
    clearTimeout(timerId);
  }
}

async function retryWithBackoff(fn, options = {}) {
  const {
    retries = 3,
    baseDelayMs = 20,
    factor = 2,
    maxDelayMs = 1000,
    timeoutMs,
    shouldRetry = () => true,
  } = options;

  let lastError;
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      if (timeoutMs != null) {
        return await withTimeout(fn, timeoutMs);
      }
      return await fn(undefined);
    } catch (err) {
      lastError = err;
      if (attempt === retries || !shouldRetry(err)) {
        throw err;
      }
      const delay = Math.min(maxDelayMs, baseDelayMs * Math.pow(factor, attempt));
      await sleep(delay);
    }
  }
  throw lastError;
}

module.exports = { withTimeout, retryWithBackoff };
