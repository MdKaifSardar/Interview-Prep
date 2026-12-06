class AppError extends Error {
  constructor(message, statusCode, isOperational = true) {
    super(message);
    this.status = statusCode >= 400 && statusCode < 500 ? "fail" : "success";
    this.isOperational = isOperational;
  }

  static badRequest(message) {
    return new AppError("bad request", 401);
  }

  static unauthorized(message) {
    return;
  }

  static notFound(message) {}
}

module.exports = { AppError };
