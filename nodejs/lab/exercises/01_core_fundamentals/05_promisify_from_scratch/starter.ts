// starter.ts
/** An error-first callback: (err) on failure, (null, result) on success. */
export type Callback<TResult> = (err: Error | null, result?: TResult) => void;

/**
 * Promisifies an error-first callback function.
 * TArgs = the original function's arguments (minus the callback).
 * TResult = what the callback receives on success.
 */
export function myPromisify<TArgs extends unknown[], TResult>(
  fn: (...args: [...TArgs, Callback<TResult>]) => void,
): (...args: TArgs) => Promise<TResult> {
  // TODO: Return a function that returns a Promise
  return function (...args: TArgs) {
    return new Promise<TResult>((resolve, reject) => {
      fn(...args, (err, result) => {
        if (err) return reject(err);
        resolve(result as TResult);
      });
    });
  };
}
