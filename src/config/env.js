/**
 * ENVIRONMENT CONFIGURATION
 * Loads .env variables and validates them using Zod.
 * This ensures the application crashes immediately if required variables are missing.
 */
const dotenv = require('dotenv');
const { z } = require('zod');

// Load .env file into process.env
dotenv.config();

/**
 * SCHEMA VALIDATION
 * Defines the required format and default values for environment variables.
 * 
 * WHY USE ZOD FOR ENVIRONMENT VARIABLES?
 * 1. Validation: Ensures required variables (like JWT_SECRET) exist before the server starts.
 * 2. Default Values: Automatically sets defaults (e.g., PORT defaults to 3000) so we don't need '|| 3000' everywhere.
 * 3. Type Conversion: Automatically converts strings from .env (like "8080") into actual Numbers.
 * 4. Strictness: Limits values using enums (like NODE_ENV) to prevent typos and unexpected behavior.
 * so this variables are stored in the application when this starts?
 * Yes, absolutely! 
 */
// All of these keys correspond to their identical variable names (NODE_ENV, PORT, etc.) inside the .env file.
const envSchema = z.object({
    // Only allows 'development', 'test', or 'production'. Defaults to 'development' if not set.
    NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
    // Reads PORT as a string from .env, then converts it to a real Number. Defaults to 3000.
    PORT: z.string().transform(Number).default('3000'),
    // The database connection URL. '.optional()' means the server won't crash if it's missing.
    DATABASE_URL: z.string().optional(),
    // Only allows specific log levels. Defaults to 'info'.
    LOG_LEVEL: z.enum(['fatal', 'error', 'warn', 'info', 'debug', 'trace']).default('info'),
    // REQUIRED. No '.optional()' or '.default()', so the server WILL crash if this is missing from .env.
    JWT_SECRET: z.string(),
    // How long a JWT token lasts before expiring. Defaults to '1d' (1 day).
    JWT_EXPIRES_IN: z.string().default('1d'),
    // Which frontend URLs are allowed to call this API. Defaults to localhost.
    ALLOWED_ORIGINS: z.string().default('http://localhost:3000'),
});

// Takes process.env (which contains all .env values as strings) and checks them
// against the schema above. safeParse won't throw an error; instead it returns
// an object with { success: true/false, data/error }.
const _env = envSchema.safeParse(process.env);

// If validation failed (missing or invalid variables), crash the server immediately
// with a clear error message so the developer knows exactly what to fix.
if (!_env.success) {
    console.error('❌ Invalid environment variables:', _env.error.format());
    process.exit(1);
}

// Export the clean, validated object so the rest of the app can safely use
// env.PORT, env.JWT_SECRET, etc. without worrying about missing or wrong values.
module.exports = _env.data;
