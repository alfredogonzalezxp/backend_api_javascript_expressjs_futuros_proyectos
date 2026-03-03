/**
 * JWT TOKEN UTILITY
 * Yes, that's exactly right! 
 * This is the central place for all JWT (JSON Web Token) logic in the project.
 * It handles:
 * 1. GENERATION: Creating a token when a user logs in (used in userService).
 * 2. VERIFICATION: Checking if a token is valid on every request (used in authMiddleware).
 */
const jwt = require('jsonwebtoken');
const env = require('../config/env');

/**
 * Signs a payload to create a new JWT token
 */
const generateToken = (payload) => {
    return jwt.sign(payload, env.JWT_SECRET, { expiresIn: env.JWT_EXPIRES_IN });
};

/**
 * Synchronously verifies a token and returns the decoded payload.
 * Returns null if the token is invalid or expired.
 */
const verifyToken = (token) => {
    try {
        return jwt.verify(token, env.JWT_SECRET);
    } catch (error) {
        return null; // Invalid token
    }
};

module.exports = { generateToken, verifyToken };
