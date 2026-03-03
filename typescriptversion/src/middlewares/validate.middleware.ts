import { Request, Response, NextFunction, RequestHandler } from 'express';
import { ZodObject } from 'zod';
import ApiResponse from '../utils/apiResponse';

/**
 * Middleware to validate request against a Zod schema.
 */
export const validateMiddleware = (schema: ZodObject<any, any>): RequestHandler => {
    return (req: Request, res: Response, next: NextFunction) => {
        try {
            schema.parse({
                body: req.body,
                query: req.query,
                params: req.params,
            });
            next();
        } catch (error: any) {
            return ApiResponse.error(res, 'Validation Error', 400, error.errors);
        }
    };
};

export default validateMiddleware;
