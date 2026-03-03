import { Request, Response } from 'express';
import userService from '../services/user.service';
import asyncHandler from '../utils/asyncHandler';
import ApiResponse from '../utils/apiResponse';

/**
 * HTTP Handlers for User requests.
 */
export const register = asyncHandler(async (req: Request, res: Response) => {
    const user = await userService.registerUser(req.body);
    return ApiResponse.success(res, user, 'User registered successfully', 201);
});

export const login = asyncHandler(async (req: Request, res: Response) => {
    const { email, password } = req.body;
    const result = await userService.loginUser(email, password);
    return ApiResponse.success(res, result, 'Login successful');
});

export default { register, login };
