function deepEqual(a, b) {
  if (Object.is(a, b)) return true;
  if (a === null || b === null || typeof a !== 'object' || typeof b !== 'object') {
    return false;
  }
  if (Array.isArray(a) !== Array.isArray(b)) {
    return false;
  }

  const keysA = Object.keys(a);
  const keysB = Object.keys(b);
  if (keysA.length !== keysB.length) return false;

  for (const key of keysA) {
    if (!Object.prototype.hasOwnProperty.call(b, key)) return false;
    if (!deepEqual(a[key], b[key])) return false;
  }
  return true;
}

function get(obj, path, defaultValue) {
  if (obj == null) return defaultValue;
  const parts = Array.isArray(path)
    ? path
    : String(path)
        .replace(/\[(\w+)\]/g, '.$1')
        .replace(/^\./, '')
        .split('.')
        .filter(Boolean);

  let curr = obj;
  for (const key of parts) {
    if (curr == null || !(key in Object(curr))) {
      return defaultValue;
    }
    curr = curr[key];
  }
  return curr === undefined ? defaultValue : curr;
}

module.exports = { deepEqual, get };
