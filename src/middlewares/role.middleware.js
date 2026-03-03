/**
 * ROLE AUTHORIZATION MIDDLEWARE
 * Restricts access to routes based on user roles.
 * Must be used AFTER authMiddleware (requires req.user to be set).
 *
 * @param  {...string} allowedRoles - The roles permitted to access the route (e.g., 'Admin').
 */
const ApiResponse = require('../utils/apiResponse');

const authorize = (...allowedRoles) => {
    return (req, res, next) => {
        // req.user is set by authMiddleware after JWT verification
        if (!req.user || !allowedRoles.includes(req.user.rol)) {
            return ApiResponse.error(res, 'Forbidden: You do not have permission to access this resource', 403);
        }
        next();
    };
};

module.exports = authorize;
