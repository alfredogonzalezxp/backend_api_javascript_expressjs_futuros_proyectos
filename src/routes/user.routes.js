/**
 * USER ROUTES
 * Specific endpoints for user management (registration, login).
 */
const express = require('express');
const router = express.Router();
const userController = require('../controllers/user.controller');
const validate = require('../middlewares/validate.middleware');
const authMiddleware = require('../middlewares/auth.middleware');
const authorize = require('../middlewares/role.middleware');
const { createUserSchema } = require('../validators/user.schema');
const { z } = require('zod');

/**
 * LOGIN VALIDATION SCHEMA
 * Ensuring email and password are provided in the correct format.
 */
const loginSchema = z.object({
    body: z.object({
        email: z.string().email(),
        password: z.string(),
    }),
});

/**
 * Public Routes
 */
router.post('/register', validate(createUserSchema), userController.register);
router.post('/login', validate(loginSchema), userController.login);

/**
 * Protected Routes
 * These routes require a valid JWT token in the Authorization header.
 */
router.get('/profile', authMiddleware, userController.getProfile);
router.get('/get-all-users', authMiddleware, authorize('Admin'), userController.getUsers);

module.exports = router;
