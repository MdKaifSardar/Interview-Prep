function createMultipliers(n) {
  const fns = [];
  for (let i = 0; i < n; i++) {
    fns.push(() => i * 2);
  }
  return fns;
}

function collectDelayedIndices(count) {
  return new Promise((resolve) => {
    if (count === 0) return resolve([]);
    const out = new Array(count);
    let done = 0;
    for (let i = 0; i < count; i++) {
      setTimeout(() => {
        out[i] = i;
        done++;
        if (done === count) resolve(out);
      }, 5);
    }
  });
}

module.exports = { createMultipliers, collectDelayedIndices };
