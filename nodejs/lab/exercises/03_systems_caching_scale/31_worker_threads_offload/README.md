# Drill 31: CPU Offloading with `worker_threads` (Q22)

## Problem Statement
Splitting CPU work with `setImmediate` still executes on the single main JavaScript thread. Truly CPU-heavy calculations (cryptography, parsing, prime sieves, image processing) must be offloaded to `worker_threads` so the main event loop stays unblocked.

## Task
Implement `countPrimes(limit)` and `runInWorker(limit)` in `starter.js`:
- **`countPrimes(limit)`**: synchronously counts prime numbers from `2` up to `limit` (throws a `RangeError` if `limit` is negative or not an integer).
- **Worker Thread execution (`!isMainThread`)**: computes `countPrimes(workerData)` and posts the result back via `parentPort.postMessage(...)`.
- **`runInWorker(limit)`** (async on main thread): spawns `new Worker(__filename, { workerData: limit })`, resolves on `'message'`, and rejects cleanly on `'error'` or non-zero `'exit'`.
