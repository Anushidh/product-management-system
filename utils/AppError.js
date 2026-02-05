// utils/AppError.js
class AppError extends Error {
  constructor(message, statusCode = 500, view = null) {
    super(message);
    this.statusCode = statusCode;
    this.view = view;
  }
}

module.exports = AppError;
