// solution.ts
export type Callback<TResult> = (err: Error | null, result?: TResult) => void;

export function myPromisify<TArgs extends unknown[], TResult>(
  fn: (...args: [...TArgs, Callback<TResult>]) => void,
): (...args: TArgs) => Promise<TResult> {
  return function (...args: TArgs) {
    return new Promise<TResult>((resolve, reject) => {
      fn(...args, (err, result) => {
        if (err) return reject(err);
        resolve(result as TResult);
      });
    });
  };
}
