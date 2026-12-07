const { Worker, isMainThread, parentPort, workerData } = require('worker_threads');

function countPrimes(limit) {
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

if (!isMainThread) {
  parentPort.postMessage(countPrimes(workerData));
}

function runInWorker(limit) {
  return new Promise((resolve, reject) => {
    const worker = new Worker(__filename, { workerData: limit });
    let settled = false;

    worker.once('message', (result) => {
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

module.exports = { countPrimes, runInWorker };
