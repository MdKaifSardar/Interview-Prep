// starter.js
/**
 * 4-argument error handling middleware.
 */
function centralErrorHandler(err, req, res, next) {
  // 1. Guard against headers already sent
  if (res.headersSent) {
    return next(err);
  }

  let statusCode = 500;
  let message = "internal server error, please wait";
  let isOperational = false;
  let details = err.details || undefined;

  // 2. Handle malformed JSON body
  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    message = "Malformed JSON payload";
    statusCode = 400;
    isOperational = true;
  } else if (err.isOperational) {
    statusCode = err.statusCode || 400;
    message = err.message;
    isOperational = true;
  }

  const status = statusCode >= 400 && statusCode < 500 ? "fail" : "error";

  const payload = {
    status,
    message: isOperational ? message : "Internal server error",
  };

  if (req.id) {
    payload.requestId = req.id;
  }

  if (details) {
    payload.details = details;
  }

  res.status(statusCode).json(payload);
}

module.exports = { centralErrorHandler };
