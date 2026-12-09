async function processSequentially(items, asyncWorker) {
  const results = [];
  items.forEach(async (item) => {
    const res = await asyncWorker(item);
    results.push(res);
  });
  return results;
}

async function collectSafeResults(tasks) {
  const settled = await Promise.all(tasks.map((t) => t()));
  return { fulfilled: settled, rejected: [] };
}

function createLatestOnly(asyncFn) {
  return async function (arg) {
    return await asyncFn(arg);
  };
}

module.exports = { processSequentially, collectSafeResults, createLatestOnly };
