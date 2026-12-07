async function processSequentially(items, asyncWorker) {
  const results = [];
  for (const item of items) {
    const res = await asyncWorker(item);
    results.push(res);
  }
  return results;
}

async function collectSafeResults(tasks) {
  const settled = await Promise.allSettled(tasks.map((t) => Promise.resolve().then(() => t())));
  const fulfilled = [];
  const rejected = [];

  for (const item of settled) {
    if (item.status === 'fulfilled') {
      fulfilled.push(item.value);
    } else {
      rejected.push(item.reason);
    }
  }
  return { fulfilled, rejected };
}

function createLatestOnly(asyncFn) {
  let latestId = 0;
  return async function (arg) {
    const callId = ++latestId;
    const result = await asyncFn(arg);
    if (callId !== latestId) return undefined;
    return result;
  };
}

module.exports = { processSequentially, collectSafeResults, createLatestOnly };
