const { Worker, isMainThread, parentPort, workerData } = require('worker_threads');

function countPrimes(limit) {}

function runInWorker(limit) {}

module.exports = { countPrimes, runInWorker };
