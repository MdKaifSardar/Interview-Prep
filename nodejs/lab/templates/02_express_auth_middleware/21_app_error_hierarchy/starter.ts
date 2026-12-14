// starter.ts
export class AppError extends Error {
  // `!` = "assigned in the constructor" — remove it once you assign them
  statusCode!: number;
  status!: 'fail' | 'error';
  isOperational!: boolean;

  constructor(message: string, statusCode: number, isOperational = true) {
    super(message);
    // TODO: set name, statusCode, status ('fail' for 4xx, 'error' otherwise), isOperational
  }

  static badRequest(message = 'Bad Request'): AppError {
    // TODO
    throw new Error('Not implemented');
  }

  static unauthorized(message = 'Unauthorized'): AppError {
    // TODO
    throw new Error('Not implemented');
  }

  static notFound(message = 'Not Found'): AppError {
    // TODO
    throw new Error('Not implemented');
  }
}
