/**
 * AUTHENTICATION MIDDLEWARE
 * Protecs routes by verifying the JWT token in the Authorization header.
 * If valid, the decoded user data is attached to the request object (req.user).
 */
const ApiResponse = require('../utils/apiResponse');
const { verifyToken } = require('../utils/token');

const authMiddleware = (req, res, next) => {
    const authHeader = req.headers.authorization;

    // Check if Bearer token is present in the headers
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return ApiResponse.error(res, 'Unauthenticated: No token provided', 401);
    }

    const token = authHeader.split(' ')[1];
    const decoded = verifyToken(token);

    // Verify token validity and expiration
    if (!decoded) {
        return ApiResponse.error(res, 'Unauthenticated: Invalid or expired token', 401);
    }

    // Attach decoded user info to request for downstream use
    req.user = decoded;
    next();
};

module.exports = authMiddleware;
