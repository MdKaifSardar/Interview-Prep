// solution.ts
export type Task<T> = () => Promise<T> | T;

export async function runWithConcurrency<T>(tasks: Task<T>[], concurrency: number): Promise<T[]> {
  if (!Number.isInteger(concurrency) || concurrency < 1) {
    throw new RangeError('concurrency must be a positive integer');
  }
  if (tasks.length === 0) return [];

  const results: T[] = new Array(tasks.length);
  let nextIndex = 0;
  const workerCount = Math.min(concurrency, tasks.length);

  async function worker(): Promise<void> {
    while (nextIndex < tasks.length) {
      const idx = nextIndex++;
      results[idx] = await tasks[idx]();
    }
  }

  await Promise.all(Array.from({ length: workerCount }, () => worker()));
  return results;
}
