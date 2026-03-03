/**
 * USER CONTROLLER
 * Handles incoming HTTP requests related to users.
 * Maps request data to Service layer functions and sends standardized responses.
 */
const userService = require('../services/user.service');
const asyncHandler = require('../utils/asyncHandler');
const ApiResponse = require('../utils/apiResponse');

/**
 * Register a new user
 */
const register = asyncHandler(async (req, res) => {
    // Call the service layer to handle the business logic of user registration.
    const user = await userService.registerUser(req.body);

    // Return a standardized success response with the created user and HTTP status 201.
    return ApiResponse.success(res, user, 'User registered successfully', 201);
});

/**
 * Login user and return JWT token
 */
const login = asyncHandler(async (req, res) => {
    // req (Request): Contains information about the incoming HTTP request (e.g., email and password in req.body).
    // res (Response): Used to send the HTTP response back to the client.
    const { email, password } = req.body;
    const result = await userService.loginUser(email, password);
    return ApiResponse.success(res, result, 'Login successful');
});

/**
 * Get authenticated user profile
 * This route is protected and identifies the user via their JWT token.
 */
const getProfile = asyncHandler(async (req, res) => {
    // req.user is populated by the authMiddleware after verifying the JWT.
    return ApiResponse.success(res, req.user, 'User profile retrieved successfully');
});

/**
 * Get all users
 */
const getUsers = asyncHandler(async (req, res) => {
    const users = await userService.getAllUsers();
    return ApiResponse.success(res, users, 'Users retrieved successfully');
});

module.exports = { register: register, login: login, getProfile, getUsers };
