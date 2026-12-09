function groupBy(arr, keyOrFn) {
  let result = {};
  const getKey =
    typeof keyOrFn === "function" ? keyOrFn : (item) => item[keyOrFn];
  for (let item of arr) {
    const key = getKey(item);
    if (!Object.hasOwn(result, key)) {
      result[key] = [item];
    } else {
      result[key].push(item);
    }
  }
  return result;
}

function dedupeById(arr) {
  let freq = new Map();

  for (let item of arr) {
    let id = item.id;
    if (!freq.has(id)) {
      freq.set(id, item);
    }
  }
  return Array.from(freq.values());
}

module.exports = { groupBy, dedupeById };
