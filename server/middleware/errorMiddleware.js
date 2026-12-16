import { AppError } from '../utils/AppError.js';

export function notFoundHandler(req, res) {
  res.status(404).json({
    success: false,
    error: {
      code: 'NOT_FOUND',
      message: `Route ${req.method} ${req.originalUrl} not found.`,
    },
  });
}

export function errorHandler(err, _req, res, _next) {
  const isOperational = err instanceof AppError || err?.isOperational === true;
  const statusCode = isOperational && err.statusCode ? err.statusCode : 500;
  const code = isOperational && err.code ? err.code : 'INTERNAL_SERVER_ERROR';

  const message =
    statusCode >= 500 && !isOperational
      ? 'An unexpected server error occurred. Please try again later.'
      : err?.message || 'An error occurred while processing your request.';

  if (process.env.NODE_ENV !== 'test') {
    console.error(`[${code}] ${statusCode}: ${err?.message || 'Unknown error'}`);
  }

  res.status(statusCode).json({
    success: false,
    error: {
      code,
      message,
    },
  });
}
