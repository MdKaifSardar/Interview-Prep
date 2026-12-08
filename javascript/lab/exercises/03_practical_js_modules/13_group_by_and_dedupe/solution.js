function groupBy(arr, keyOrFn) {
  const getKey =
    typeof keyOrFn === "function" ? keyOrFn : (item) => item[keyOrFn];
  return arr.reduce((acc, item) => {
    const k = String(getKey(item));
    if (!Object.prototype.hasOwnProperty.call(acc, k)) {
      acc[k] = [];
    }
    acc[k].push(item);
    return acc;
  }, {});
}

function dedupeById(arr) {
  const seen = new Map();
  for (const item of arr) {
    if (!seen.has(item.id)) {
      seen.set(item.id, item);
    }
  }
  return Array.from(seen.values());
}

module.exports = { groupBy, dedupeById };
