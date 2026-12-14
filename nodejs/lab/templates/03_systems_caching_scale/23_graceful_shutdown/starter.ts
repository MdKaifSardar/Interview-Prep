// starter.ts
/** Anything with an error-first `close(cb)` — e.g. an http.Server. */
export type ClosableServer = { close: (cb: (err?: Error) => void) => void };
export type CleanupTask = () => Promise<void>;

/**
 * Orchestrates graceful shutdown of an HTTP server and dependent resources.
 * Returns the shutdown trigger.
 */
export function createShutdownHandler(
  server: ClosableServer,
  cleanupTasks: CleanupTask[] = [],
  options: { timeoutMs?: number } = {},
): () => Promise<boolean> {
  // TODO: Return async shutdown trigger
  return async () => false;
}
