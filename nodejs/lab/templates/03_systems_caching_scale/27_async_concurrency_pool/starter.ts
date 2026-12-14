// starter.ts
/** A task is a zero-arg function returning T or Promise<T>. */
export type Task<T> = () => Promise<T> | T;

/**
 * Runs tasks with at most `concurrency` in flight; results keep input order.
 * Generic: pass Task<string>[] → get Promise<string[]>.
 */
export async function runWithConcurrency<T>(tasks: Task<T>[], concurrency: number): Promise<T[]> {
  // TODO
  throw new Error('Not implemented');
}
