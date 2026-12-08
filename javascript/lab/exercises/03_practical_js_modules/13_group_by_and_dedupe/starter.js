function groupBy(arr, keyOrFn) {
  const getKey =
    typeof keyOrFn === "function" ? keyOrFn : (item) => item[keyOrFn];
  const result = {};
  for (let item of arr) {
    const key = String(getKey(item));
    if (!Object.hasOwn(result, key)) {
      result[key] = [];
    }
    result[key].push(item);
  }
  return result;
}

function dedupeById(arr) {
  let unique = new Map();

  for (let item of arr) {
    if (!unique.has(item.id)) {
      unique.set(item.id, item);
    }
  }

  let result = [];

  for (let [key, value] of unique) {
    result.push(value);
  }

  return result;
}

module.exports = { groupBy, dedupeById };
