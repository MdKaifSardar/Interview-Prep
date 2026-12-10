async function runWithConcurrencyLimit(tasks, limit) {
  if (!Number.isInteger(limit) || limit < 1) {
    return "limit must be a positive integer";
  }

  if (tasks.length == 0) return [];

  let results = new Array(tasks.length);

  for (let i = 0; i < tasks.length; i += limit) {
    const batch = tasks.slice(i, i + limit);
    const batchResult = await Promise.all(batch.map((fn) => fn()));
    results.push(batchResult);
  }

  return results;
}

module.exports = { runWithConcurrencyLimit };
