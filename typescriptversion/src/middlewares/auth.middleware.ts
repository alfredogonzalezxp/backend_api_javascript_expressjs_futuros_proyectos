import { Request, Response, NextFunction } from 'express';
import ApiResponse from '../utils/apiResponse';
import { verifyToken } from '../utils/token';

/**
 * Validates the JWT token in the Authorization header.
 */
export const authMiddleware = (req: Request, res: Response, next: NextFunction) => {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return ApiResponse.error(res, 'Unauthenticated: No token provided', 401);
    }

    const token = authHeader.split(' ')[1];
    const decoded = verifyToken(token);

    if (!decoded) {
        return ApiResponse.error(res, 'Unauthenticated: Invalid or expired token', 401);
    }

    req.user = decoded;
    next();
};

export default authMiddleware;
