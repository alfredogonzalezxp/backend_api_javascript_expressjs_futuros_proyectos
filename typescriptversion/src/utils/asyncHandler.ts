import { Request, Response, NextFunction, RequestHandler } from 'express';

/**
 * Wraps async express routes to catch errors and pass them to global error middleware.
 */
export const asyncHandler = (fn: (req: Request, res: Response, next: NextFunction) => Promise<any>): RequestHandler => {
    return (req: Request, res: Response, next: NextFunction) => {
        Promise.resolve(fn(req, res, next)).catch(next);
    };
};

export default asyncHandler;
