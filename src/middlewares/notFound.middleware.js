/**
 * NOT FOUND MIDDLEWARE
 * This is triggered ONLY when a user tries to access a URL/route that does not exist.
 * It is NOT for business logic failures (like wrong passwords during login).
 */
const ApiResponse = require('../utils/apiResponse');

const notFoundMiddleware = (req, res, next) => {
    // req (Request): Express provides this object containing details of the failed request (e.g., req.originalUrl).
    // res (Response): Express provides this object to send the 404 error back to the client.
    // next: A function to move to the next middleware (not used here as we send a final response).
    return ApiResponse.error(res, `Route not found: ${req.originalUrl}`, 404);
};

module.exports = notFoundMiddleware;
