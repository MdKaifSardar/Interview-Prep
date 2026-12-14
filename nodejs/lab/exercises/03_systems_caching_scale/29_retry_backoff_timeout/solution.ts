// solution.ts
export type RetryOptions = {
  retries?: number;
  baseDelayMs?: number;
  factor?: number;
  maxDelayMs?: number;
  timeoutMs?: number;
  shouldRetry?: (err: unknown) => boolean;
};

const sleep = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

export async function withTimeout<T>(
  fn: (signal: AbortSignal) => Promise<T> | T,
  timeoutMs: number,
): Promise<T> {
  const controller = new AbortController();
  let timerId: NodeJS.Timeout | undefined;

  const timeoutPromise = new Promise<never>((_, reject) => {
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

export async function retryWithBackoff<T>(
  fn: (signal?: AbortSignal) => Promise<T> | T,
  options: RetryOptions = {},
): Promise<T> {
  const {
    retries = 3,
    baseDelayMs = 20,
    factor = 2,
    maxDelayMs = 1000,
    timeoutMs,
    shouldRetry = () => true,
  } = options;

  let lastError: unknown;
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
