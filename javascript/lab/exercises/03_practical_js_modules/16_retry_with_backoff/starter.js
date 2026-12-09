function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function retryWithBackoff(fn, retries = 3, delayMs = 20) {
  for (let i = 0; i <= retries; i++) {
    try {
      result = await fn();
      return result;
    } catch (err) {
      lasteError = err;
      await sleep(delayMs * 2 ** i);
    }
  }
  throw lasteError;
}

module.exports = { sleep, retryWithBackoff };
