function flatten(arr, depth = Infinity) {
  if (depth <= 0) return [...arr];
  const result = [];
  for (let item of arr) {
    if (Array.isArray(item)) {
      result.push(...flatten(item, depth - 1));
    } else {
      result.push(item);
    }
  }
  return result;
}

module.exports = { flatten };
