Array.prototype.myReduce = function (callback, initialValue) {
  if (typeof callback !== 'function') {
    throw new TypeError(`${callback} is not a function`);
  }

  const len = this.length;
  let hasInitial = arguments.length >= 2;
  let acc = initialValue;
  let startIndex = 0;

  if (!hasInitial) {
    while (startIndex < len && !(startIndex in this)) {
      startIndex++;
    }
    if (startIndex >= len) {
      throw new TypeError('Reduce of empty array with no initial value');
    }
    acc = this[startIndex++];
  }

  for (let i = startIndex; i < len; i++) {
    if (i in this) {
      acc = callback(acc, this[i], i, this);
    }
  }

  return acc;
};

module.exports = { myReduce: Array.prototype.myReduce };
