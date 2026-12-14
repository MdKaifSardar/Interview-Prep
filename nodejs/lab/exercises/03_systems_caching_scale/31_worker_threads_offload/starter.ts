// starter.ts
import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads';

/** Counts primes from 2..limit. Throws RangeError if limit is negative or not an integer. */
export function countPrimes(limit: number): number {
  // TODO
  throw new Error('Not implemented');
}

// TODO: when this file runs as a worker (!isMainThread), compute countPrimes(workerData)
//       and send it back with parentPort.postMessage(...)

/**
 * Runs countPrimes(limit) in a worker thread.
 * TS note: a worker can't load .ts by itself. Start it with a bootstrap that registers tsx first:
 *   const bootstrap = `require('tsx/cjs/api').register(); require(${JSON.stringify(__filename)});`;
 *   new Worker(bootstrap, { eval: true, workerData: limit });
 */
export function runInWorker(limit: number): Promise<number> {
  // TODO
  throw new Error('Not implemented');
}
