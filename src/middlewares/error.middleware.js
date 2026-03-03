/**
 * GLOBAL ERROR MIDDLEWARE
 * Catches all errors thrown in the application and sends a standardized
 * JSON response to the client. Includes logging for monitoring.
 */
const logger = require('../config/logger');
const ApiResponse = require('../utils/apiResponse');

const errorMiddleware = (err, req, res, next) => {
    // err: The error object containing details like message and stack trace.
    // req (Request): The incoming request object where the error occurred.
    // res (Response): The object used to send the error response back.
    // next: Express identifies this as an error handler because it has exactly 4 arguments.
    const statusCode = err.statusCode || 500;
    const message = err.message || 'Internal Server Error';

    // Log the error details for server-side debugging
    logger.error({
        msg: message,
        stack: err.stack,
        path: req.path,
        method: req.method,
    });

    // Send standardized error response
    // In development, the stack trace is included in the response data
    return ApiResponse.error(res, message, statusCode, process.env.NODE_ENV === 'development' ? err.stack : null);
};

module.exports = errorMiddleware;
