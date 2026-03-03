import { Response } from 'express';

/**
 * Standardized API Response structure.
 */
export class ApiResponse<T = any> {
    public statusCode: number;
    public success: boolean;
    public message: string;
    public data: T | null;

    constructor(statusCode: number, data: T | null, message: string = 'Success') {
        this.statusCode = statusCode;
        this.success = statusCode < 400;
        this.message = message;
        this.data = data;
    }

    /**
     * Send a successful response.
     */
    static success<T>(res: Response, data: T, message: string = 'Success', statusCode: number = 200): Response {
        return res.status(statusCode).json(new ApiResponse(statusCode, data, message));
    }

    /**
     * Send an error response.
     */
    static error(res: Response, message: string = 'Error', statusCode: number = 500, data: any = null): Response {
        return res.status(statusCode).json(new ApiResponse(statusCode, data, message));
    }
}

export default ApiResponse;
