import { z } from 'zod';

/**
 * Schemas for validating user requests.
 */
export const createUserSchema = z.object({
    body: z.object({
        nombre: z.string().min(2, 'Name must be at least 2 characters'),
        email: z.string().email('Invalid email address'),
        password: z.string().min(6, 'Password must be at least 6 characters'),
        rol: z.enum(['Admin', 'User']).default('User'),
    }),
});

export const loginSchema = z.object({
    body: z.object({
        email: z.string().email('Invalid email address'),
        password: z.string(),
    }),
});
