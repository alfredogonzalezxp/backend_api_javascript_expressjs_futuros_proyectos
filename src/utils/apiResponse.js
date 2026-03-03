/**
 * API RESPONSE UTILITY
 * This utility standardizes all responses sent to the client. It is used for both:
 * 1. SUCCESS: e.g., after successful register or login.
 * 2. ERRORS: e.g., for failed logins, route not found, or server errors.
 * This ensures the frontend always receives the same JSON structure.
 */
class ApiResponse {
    constructor(statusCode, data, message = 'Success') {
        this.statusCode = statusCode;
        // statusCode < 400 means success (true), >= 400 means error (false)
        this.success = statusCode < 400;
        this.message = message;
        this.data = data;
    }

    /**
     * Send a success response
     */
    static success(res, data, message = 'Success', statusCode = 200) {
        return res.status(statusCode).json(new ApiResponse(statusCode, data, message));
    }

    /**
     * Send an error response
     */
    static error(res, message = 'Error', statusCode = 500, data = null) {
        return res.status(statusCode).json(new ApiResponse(statusCode, data, message));
    }
}

module.exports = ApiResponse;
