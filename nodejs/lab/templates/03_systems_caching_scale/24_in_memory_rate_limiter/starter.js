function createRateLimiter({ maxRequests, windowMs }) {
  const hits = new Map();
  return (req, res, next) => {
    const ip = req.ip || req.socket?.remoteAddress;
    let record = hits.get(ip);
    const now = Date.now();

    if (!record || record.expTime < now) {
      record = { count: 1, expTime: now + windowMs };
      hits.set(ip, record);
      return next();
    } else if (record.count >= maxRequests) {
      let timeToWait = Math.ceil((record.expTime - now) / 1000);
      res.setHeader("Retry-After", String(timeToWait));
      return res.status(429).json({
        success: false,
        error: "Too many requests, please try again later.",
        retryAfter: timeToWait,
      });
    }

    record.count++;
    next();
  };
}

module.exports = { createRateLimiter };
