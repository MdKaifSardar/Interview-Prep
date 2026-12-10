// starter.js
/**
 * Sums an array of numbers in chunks using setImmediate to avoid starving the event loop.
 * @param {number[]} numbers
 * @param {number} chunkSize
 * @returns {Promise<number>}
 */

const { setImmediate } = require("node:timers/promises");

async function chunkedSum(numbers, chunkSize) {
  let total = 0;
  for (let i = 0; i < numbers.length; i += chunkSize) {
    const end = Math.min(i + chunkSize, numbers.length);
    for (let j = i; j < end; j++) {
      total += numbers[j];
    }
    if (end < numbers.length) {
      await setImmediate();
    }
  }
  return total;
}
module.exports = { chunkedSum };
