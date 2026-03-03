/**
 * USER VALIDATION SCHEMA
 * This file defines the "rules" for user data.
 * It uses the 'zod' library to ensure that when a user registers:
 * 1. The 'name' is at least 2 characters long.
 * 2. The 'email' is a valid email format.
 * 3. The 'password' is at least 6 characters long.
 * If the data is wrong, it stops the request before it even reaches the database.
 */
const { z } = require('zod');

const createUserSchema = z.object({
    body: z.object({
        name: z.string().min(2),
        email: z.string().email(),
        password: z.string().min(6),
    }),
});

module.exports = { createUserSchema };
