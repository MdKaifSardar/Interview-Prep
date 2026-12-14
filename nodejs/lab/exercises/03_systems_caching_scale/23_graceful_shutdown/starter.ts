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
  { timeoutMs = 1000 }: { timeoutMs?: number } = {},
): () => Promise<boolean> {
  // TODO: Return async shutdown trigger
  return async () => {
    const closingTask = async () => {
      server.close((err) => {
        if(err){
          throw new Error(err);
        }
      });
      for(let task of cleanupTasks){
        try{
          await task();
        }catch(err){
          throw new Error(err);
        }
      }
      return true;
    };
    const timerPromise = new Promise((res, rej) => setTimeout(() => {
      res(true);
    }, timeoutMs));

    return Promise.race([closingTask(), timerPromise]);
  };
}
