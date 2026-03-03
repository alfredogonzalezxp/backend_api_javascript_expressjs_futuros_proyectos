import { Request, Response, NextFunction } from 'express';
import logger from '../config/logger';
import ApiResponse from '../utils/apiResponse';
import env from '../config/env';

/**
 * Global error handler for the application.
 */
export const errorMiddleware = (err: any, req: Request, res: Response, next: NextFunction) => {
    const statusCode = err.statusCode || 500;
    const message = err.message || 'Internal Server Error';

    logger.error({
        msg: message,
        stack: err.stack,
        path: req.path,
        method: req.method,
    });

    return ApiResponse.error(
        res,
        message,
        statusCode,
        env.NODE_ENV === 'development' ? err.stack : null
    );
};

export default errorMiddleware;
