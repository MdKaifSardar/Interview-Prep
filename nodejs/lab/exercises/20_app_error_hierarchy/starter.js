class AppError extends Error {
  constructor(message, statusCode, isOperational) {}

  static badRequest(message) {}

  static unauthorized(message) {}

  static notFound(message) {}
}

module.exports = { AppError };
