/**
 * LOGGER CONFIGURATION
 * 
 * This module provides a centralized, high-performance logging system using Pino.
 * 
 * Key Features:
 * 1. Environment-Aware Formatting:
 *    - Development: Uses 'pino-pretty' for colorized, human-readable terminal output.
 *    - Production: Outputs raw JSON, optimized for log processors (e.g., ELK Stack, Datadog).
 * 2. High Performance: Extremely low-overhead logging that minimizes impact on app throughput.
 * 3. Configurable Levels: Log sensitivity (info, debug, error, etc.) is controlled via env.LOG_LEVEL.
 * 4. Consistency: Exporting a single instance ensures uniform log formatting across the app.
 */
const pino = require('pino');
const env = require('./env');

const logger = pino({
    // Minimum importance level of logs to record (e.g., 'info', 'debug').
    level: env.LOG_LEVEL,
    // Configuration for how logs are sent and formatted based on the environment.
    transport: env.NODE_ENV === 'development' ? {
        // In development, use pino-pretty for human-readable, colorized output.
        target: 'pino-pretty',
        options: {
            colorize: true,
            ignore: 'pid,hostname', // Hide process ID and hostname for cleaner output.
        }
    } : undefined, // In production, use standard raw JSON for high performance.
});

module.exports = logger;
