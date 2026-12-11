/**
 * Custom HTTP error carrying a status code for centralized handling.
 */
class AppError extends Error {
  /**
   * @param {string} message - Error message for the client.
   * @param {number} [statusCode=500] - HTTP status code.
   */
  constructor(message, statusCode = 500) {
    super(message);
    this.name = "AppError";
    this.statusCode = statusCode;
  }
}

/**
 * Handles requests that do not match any registered route.
 */
function notFoundMiddleware(req, res, next) {
  next(new AppError(`Route not found: ${req.method} ${req.originalUrl}`, 404));
}

/**
 * Centralized Express error-handling middleware.
 */
function errorMiddleware(err, req, res, next) {
  let statusCode = err.statusCode || 500;
  let message = err.message || "Internal Server Error";
  let errors;

  if (err.name === "ValidationError") {
    statusCode = 400;
    errors = Object.values(err.errors).map((item) => item.message);
    message = errors.join(", ");
  } else if (err.name === "CastError") {
    statusCode = 400;
    message = `Invalid ${err.path}: ${err.value}`;
  } else if (err.code === 11000) {
    statusCode = 409;
    const duplicateFields = err.keyPattern ? Object.keys(err.keyPattern) : ["field"];
    message = `Duplicate value for ${duplicateFields.join(", ")}`;
  }

  const response = {
    success: false,
    message,
  };

  if (errors) {
    response.errors = errors;
  }

  if (process.env.NODE_ENV === "development" && err.stack) {
    response.stack = err.stack;
  }

  res.status(statusCode).json(response);
}

module.exports = {
  AppError,
  notFoundMiddleware,
  errorMiddleware,
};
