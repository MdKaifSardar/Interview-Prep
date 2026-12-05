// starter.js
/**
 * Middleware that attaches req.id and sets X-Request-Id header.
 */
let { randomUUID } = require("crypto");

function requestIdMiddleware(req, res, next) {
  req.id = req.header["X-Request-Id"] || randomUUID();
  res.setHeader("X-Request-Id", req.id);
  next();
}

/**
 * Middleware that tracks response duration and sets X-Response-Time-Ms header.
 */
function requestTimerMiddleware(req, res, next) {
  req.startTime = Date.now();
  let resHook = res.send;

  res.send = function (...args) {
    duration = Date.now() - req.startTime;
    res.setHeader("X-Response-Time-Ms", duration);
    resHook.apply(this, args);
  };

  next();
}

module.exports = { requestIdMiddleware, requestTimerMiddleware };
