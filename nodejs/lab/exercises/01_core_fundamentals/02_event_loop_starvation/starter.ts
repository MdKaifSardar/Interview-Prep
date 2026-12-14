// starter.ts
/**
 * Sums an array of numbers in chunks using setImmediate to avoid starving the event loop.
 */

import { setImmediate } from 'node:timers/promises';

export async function chunkedSum(numbers: number[], chunkSize: number): Promise<number> {
    let total = 0;
    for (let index = 0; index < numbers.length; index++) {
      total += numbers[index];
      if (index > 0 && index % chunkSize === 0) {
        await setImmediate(); // Safe! No arguments needed
      }
    }
    return total;
}
