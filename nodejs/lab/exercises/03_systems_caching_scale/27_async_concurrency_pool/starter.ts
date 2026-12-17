// starter.ts
/** A task is a zero-arg function returning T or Promise<T>. */
export type Task<T> = () => Promise<T> | T;

/**
 * Runs tasks with at most `concurrency` in flight; results keep input order.
 * Generic: pass Task<string>[] → get Promise<string[]>.
 */
export async function runWithConcurrency<T>(tasks: Task<T>[], concurrency: number): Promise<T[]> {
  if(!Number.isInteger(concurrency) || concurrency < 1) throw new RangeError('concurrency must be a positive integer');;

  let result: T[] = [];
  let n = tasks.length;
  let idx = 0;
  async function worker(){
    while(idx < n){
      let curr = idx++;
      result[curr] = await tasks[curr]();
    }
  } 
  let limitedWorkers = Array.from({length: Math.min(concurrency, n)}, () => worker())
  await Promise.all(limitedWorkers);
  return result;
}
