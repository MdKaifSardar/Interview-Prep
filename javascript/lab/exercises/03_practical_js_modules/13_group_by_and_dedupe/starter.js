function groupBy(arr, keyOrFn) {
  const getKey =
    typeof keyOrFn === "function" ? keyOrFn : (item) => item[keyOrFn];

  let result = {};
  for (let item of arr) {
    let key = getKey(item);
    if (!String(key)) throw new Error(`Key not possible for: ${item}`);
    if (Object.hasOwn(result, key)) {
      result[key].push(item);
    } else {
      result[key] = [item];
    }
  }
  return result;
}

function dedupeById(arr) {
  if (!Array.isArray(arr)) throw new TypeError("Object must be an array");
  let result = new Map();
  for (let item of arr) {
    let id = item.id;
    if (!result.has(id)) {
      result.set(id, item);
    }
  }
  return Array.from(result.values());
}

module.exports = { groupBy, dedupeById };
