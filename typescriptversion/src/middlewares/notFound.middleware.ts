import { Request, Response, NextFunction } from 'express';
import ApiResponse from '../utils/apiResponse';

/**
 * Handles routes that are not found.
 */
export const notFoundMiddleware = (req: Request, res: Response, next: NextFunction) => {
    return ApiResponse.error(res, `Route not found: ${req.originalUrl}`, 404);
};

export default notFoundMiddleware;
