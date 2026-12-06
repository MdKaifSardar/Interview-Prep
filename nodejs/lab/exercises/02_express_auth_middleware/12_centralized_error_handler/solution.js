// solution.js
function centralErrorHandler(err, req, res, next) {
  // 1. Guard against headers already sent (e.g. streaming responses)
  if (res.headersSent) {
    return next(err);
  }

  let statusCode = 500;
  let message = "Internal server error";
  let isOperational = false;
  let details = err.details || undefined;

  // 2. Handle Body-Parser Malformed JSON SyntaxError
  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    statusCode = 400;
    message = "Malformed JSON payload";
    isOperational = true;
  } else if (err.isOperational) {
    // 3. Handle Custom Operational AppError
    statusCode = err.statusCode || 400;
    message = err.message;
    isOperational = true;
  }

  const status = statusCode >= 400 && statusCode < 500 ? "fail" : "error";

  const payload = {
    status,
    message: isOperational ? message : "Internal server error",
  };

  // 4. Attach request tracing ID if present (from requestIdMiddleware)
  if (req.id) {
    payload.requestId = req.id;
  }

  // 5. Attach validation details if present
  if (details) {
    payload.details = details;
  }

  res.status(statusCode).json(payload);
}

module.exports = { centralErrorHandler };
