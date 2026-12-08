function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function retryWithBackoff(fn, retries = 3, delayMs = 20) {
  let lastError;
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      return await fn();
    } catch (err) {
      lastError = err;
      if (attempt === retries) {
        throw err;
      }
      await sleep(delayMs * Math.pow(2, attempt));
    }
  }
  throw lastError;
}

module.exports = { sleep, retryWithBackoff };
