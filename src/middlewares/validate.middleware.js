/**
 * VALIDATION MIDDLEWARE
 * Higher-order middleware that validates request data against a Zod schema.
 * Checks body, query, and params to ensure contract adherence.
 */
const ApiResponse = require('../utils/apiResponse');

const validateMiddleware = (schema) => (req, res, next) => {
    try {
        // Parse and validate request components
        schema.parse({
            body: req.body,
            query: req.query,
            params: req.params,
        });
        next();
    } catch (error) {
        // Return 400 Bad Request if validation fails
        return ApiResponse.error(res, 'Validation Error', 400, error.errors);
    }
};

module.exports = validateMiddleware;
