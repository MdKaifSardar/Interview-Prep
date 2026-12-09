function deepEqual(a, b) {
  if (Object.is(a, b)) return true;

  if (
    a == null ||
    b == null ||
    typeof a !== "object" ||
    typeof b !== "object"
  ) {
    return false;
  }

  const keyA = Object.keys(a);
  const keyB = Object.keys(b);
  if (keyA.length !== keyB.length || Array.isArray(a) !== Array.isArray(b)) {
    return false;
  }

  for (let key of keyA) {
    if (!Object.hasOwn(b, key) || !deepEqual(a[key], b[key])) return false;
  }
  return true;
}

function get(obj, path, defaultValue) {
  let keys = [];
  if (!Array.isArray(path)) {
    keys = path.replace(/\[(\w+)\]/g, ".$1").split(".");
  } else {
    keys = path;
  }
  let curr = obj;
  for (let key of keys) {
    if (curr == null) return defaultValue;
    curr = curr[key];
  }
  return curr === undefined ? defaultValue : curr;
}

module.exports = { deepEqual, get };
