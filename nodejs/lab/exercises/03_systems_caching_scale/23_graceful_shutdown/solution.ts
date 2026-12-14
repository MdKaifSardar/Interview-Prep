// solution.ts
export type ClosableServer = { close: (cb: (err?: Error) => void) => void };
export type CleanupTask = () => Promise<void>;

export function createShutdownHandler(
  server: ClosableServer,
  cleanupTasks: CleanupTask[] = [],
  options: { timeoutMs?: number } = {},
): () => Promise<boolean> {
  const timeoutMs = options.timeoutMs || 5000;
  let isShuttingDown = false;

  return async function shutdown(): Promise<boolean> {
    if (isShuttingDown) return true;
    isShuttingDown = true;

    // Only the callback-style API (server.close) is wrapped in `new Promise`
    const work = (async () => {
      await new Promise<void>((resolve, reject) => {
        server.close((err) => (err ? reject(err) : resolve()));
      });
      for (const task of cleanupTasks) {
        await task(); // in order: DB after server, etc.
      }
      return true;
    })();

    let timer: NodeJS.Timeout | undefined;
    // Promise<never>: this promise can only reject, never resolve with a value
    const timeout = new Promise<never>((_, reject) => {
      timer = setTimeout(() => reject(new Error('Shutdown timeout exceeded')), timeoutMs);
      timer.unref();
    });

    try {
      return await Promise.race([work, timeout]);
    } finally {
      clearTimeout(timer);
    }
  };
}
