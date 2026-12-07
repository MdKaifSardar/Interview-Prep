function createMultipliers(n) {
  var fns = [];
  for (var i = 0; i < n; i++) {
    fns.push(function () {
      return i * 2;
    });
  }
  return fns;
}

function collectDelayedIndices(count) {
  return new Promise((resolve) => {
    const out = new Array(count);
    let done = 0;
    if (count === 0) return resolve([]);
    for (var i = 0; i < count; i++) {
      setTimeout(() => {
        out[i] = i;
        done++;
        if (done === count) resolve(out);
      }, 5);
    }
  });
}

module.exports = { createMultipliers, collectDelayedIndices };
