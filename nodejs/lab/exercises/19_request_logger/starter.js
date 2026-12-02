function createRequestLogger(logFn) {
  return (req, res, next) => {
    startTime = Date.now();

    res.on("finished", () => {
      duration = Date.now() - startTime;
      logFn({
        method: req.method,
        url: req.originalUrl || req.url,
        status: res.statusCode,
        duration,
      });
    });

    next();
  };
}

module.exports = { createRequestLogger };
