function flatten(arr, depth = Infinity) {
  let result = new Array();
  if (depth == 0) {
    return arr;
  }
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
