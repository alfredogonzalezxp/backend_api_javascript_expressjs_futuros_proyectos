import { Request, Response } from 'express';
import ApiResponse from '../utils/apiResponse';
import asyncHandler from '../utils/asyncHandler';

/**
 * Health check handler.
 */
export const getHealth = asyncHandler(async (req: Request, res: Response) => {
    const healthData = {
        uptime: process.uptime(),
        message: 'OK',
        timestamp: Date.now()
    };
    return ApiResponse.success(res, healthData, 'System is healthy');
});

export default { getHealth };
