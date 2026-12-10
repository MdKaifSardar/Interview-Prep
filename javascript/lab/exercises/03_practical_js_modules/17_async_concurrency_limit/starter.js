async function runWithConcurrencyLimit(tasks, limit) {
  if (!Number.isInteger(limit) || limit < 1) {
    throw new RangeError("Limit must be a positive integer");
  }
  if (tasks.length == 0) {
    return [];
  }
  let result = [];
  let idx = 0;
  async function worker() {
    while (idx < tasks.length) {
      const curr = idx++;
      result[curr] = await tasks[curr]();
    }
  }

  const workers = Array.from({ length: Math.min(limit, tasks.length) }, () =>
    worker(),
  );

  await Promise.all(workers);
  return result;
}

module.exports = { runWithConcurrencyLimit };
