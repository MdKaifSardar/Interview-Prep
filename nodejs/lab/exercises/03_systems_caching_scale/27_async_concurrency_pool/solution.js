async function runWithConcurrency(tasks, concurrency) {
  if (!Number.isInteger(concurrency) || concurrency < 1) {
    throw new RangeError('concurrency must be a positive integer');
  }
  if (tasks.length === 0) return [];

  const results = new Array(tasks.length);
  let nextIndex = 0;
  const workerCount = Math.min(concurrency, tasks.length);

  async function worker() {
    while (nextIndex < tasks.length) {
      const idx = nextIndex++;
      results[idx] = await tasks[idx]();
    }
  }

  await Promise.all(Array.from({ length: workerCount }, () => worker()));
  return results;
}

module.exports = { runWithConcurrency };
