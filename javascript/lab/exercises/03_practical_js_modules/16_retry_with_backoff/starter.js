function sleep(ms) {
  return new Promise((resolve, _) => setTimeout(resolve, ms));
}

async function retryWithBackoff(fn, retries = 3, delayMs = 20) {
  if (typeof fn !== "function") throw new TypeError("fn is not fn");
  for (let i = 0; i <= retries; i++) {
    try {
      let result = await fn();
      return result;
    } catch (err) {
      if (i == retries) {
        throw err;
      }
      await sleep(delayMs * 2 ** i);
    }
  }
}

module.exports = { sleep, retryWithBackoff };
