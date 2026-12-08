function throttle(fn, limit) {
  let inCooldown = false;
  let lastArgs = null;
  let lastContext = null;

  return function throttled(...args) {
    if (!inCooldown) {
      fn.apply(this, args);
      inCooldown = true;

      const scheduleCooldown = () => {
        setTimeout(() => {
          if (lastArgs !== null) {
            const pendingArgs = lastArgs;
            const pendingCtx = lastContext;
            lastArgs = null;
            lastContext = null;
            fn.apply(pendingCtx, pendingArgs);
            scheduleCooldown();
          } else {
            inCooldown = false;
          }
        }, limit);
      };

      scheduleCooldown();
    } else {
      lastArgs = args;
      lastContext = this;
    }
  };
}

module.exports = { throttle };
