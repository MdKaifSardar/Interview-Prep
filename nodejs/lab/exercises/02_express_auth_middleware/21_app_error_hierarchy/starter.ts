// starter.ts
export class AppError extends Error {
  // TS classes must declare their fields up front
  statusCode: number;
  status: string;
  isOperational: boolean;

  constructor(message: string, statusCode: number, isOperational = true) {
    super(message);
    this.status = statusCode >= 400 && statusCode < 500 ? "fail" : "success";
    this.isOperational = isOperational;
  }

  static badRequest(message: string): AppError {
    return new AppError("bad request", 401);
  }

  static unauthorized(message: string): AppError {
    return;
  }

  static notFound(message: string): AppError {}
}
