async function runWithConcurrencyLimit(tasks, limit) {
  if (!Array.isArray(tasks)) throw new TypeError("tasks must be an object");
  if (!Number.isInteger(limit) || limit < 1)
    throw new RangeError("limit must be a pos integet");
  if (tasks.length === 0) return [];
  let result = [];
  let idx = 0;
  const worker = async () => {
    while (idx < tasks.length) {
      const curr = idx++;
      result[curr] = await tasks[curr]();
    }
  };

  let calls = [];
  const count = min(limit, tasks.length);
  for (let i = 0; i < limit; i++) {
    calls.push(worker());
  }
  await Promise.all(calls);
  return result;
}

module.exports = { runWithConcurrencyLimit };
