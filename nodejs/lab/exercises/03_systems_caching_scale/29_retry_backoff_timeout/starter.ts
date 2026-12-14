// starter.ts
export type RetryOptions = {
  retries?: number;
  baseDelayMs?: number;
  factor?: number;
  maxDelayMs?: number;
  timeoutMs?: number;
  shouldRetry?: (err: unknown) => boolean; // caught errors are `unknown` in TS
};

/**
 * Runs fn with an AbortSignal; rejects with an Error named 'TimeoutError' (and aborts the signal)
 * if it takes longer than timeoutMs.
 */
export async function withTimeout<T>(
  fn: (signal: AbortSignal) => Promise<T> | T,
  timeoutMs: number,
): Promise<T> {
  // TODO
  throw new Error('Not implemented');
}

/** Retries fn with exponential backoff: delay = min(maxDelayMs, baseDelayMs * factor^attempt). */
export async function retryWithBackoff<T>(
  fn: (signal?: AbortSignal) => Promise<T> | T,
  options: RetryOptions = {},
): Promise<T> {
  // TODO
  throw new Error('Not implemented');
}
