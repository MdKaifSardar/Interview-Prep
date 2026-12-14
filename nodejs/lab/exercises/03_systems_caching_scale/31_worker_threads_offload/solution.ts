// solution.ts
import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads';

export function countPrimes(limit: number): number {
  if (!Number.isInteger(limit) || limit < 0) {
    throw new RangeError('limit must be a non-negative integer');
  }
  if (limit < 2) return 0;

  let count = 0;
  for (let n = 2; n <= limit; n++) {
    let isPrime = true;
    for (let d = 2; d * d <= n; d++) {
      if (n % d === 0) {
        isPrime = false;
        break;
      }
    }
    if (isPrime) count++;
  }
  return count;
}

// Runs only inside the worker thread. parentPort is `MessagePort | null` (null on the main thread).
if (!isMainThread && parentPort) {
  parentPort.postMessage(countPrimes(workerData as number));
}

export function runInWorker(limit: number): Promise<number> {
  return new Promise((resolve, reject) => {
    // A worker is a fresh JS environment that can't load .ts on its own, so we start it with a
    // tiny bootstrap: register tsx's require hook, then load this file.
    // (In compiled JS you'd just do `new Worker(__filename, { workerData })`.)
    const bootstrap = `require('tsx/cjs/api').register(); require(${JSON.stringify(__filename)});`;
    const worker = new Worker(bootstrap, { eval: true, workerData: limit });
    let settled = false;

    worker.once('message', (result: number) => {
      settled = true;
      resolve(result);
    });
    worker.once('error', (err) => {
      settled = true;
      reject(err);
    });
    worker.once('exit', (code) => {
      if (!settled && code !== 0) {
        reject(new Error(`Worker exited with code ${code}`));
      }
    });
  });
}
