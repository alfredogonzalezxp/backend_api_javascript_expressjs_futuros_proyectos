import app from './app';
import env from './config/env';
import logger from './config/logger';
import { connectDB, pool } from './config/db';
import initializeDB from './config/dbInitializer';

/**
 * Server startup logic.
 */
const startServer = async (): Promise<void> => {
    const server = app.listen(env.PORT, async () => {
        try {
            // 1. Establish DB connection
            await connectDB();
            // 2. Initialize schema and seed data
            await initializeDB(pool);
            logger.info(`🚀 Server running in ${env.NODE_ENV} mode on port ${env.PORT} (TypeScript)`);
        } catch (error: any) {
            logger.error('❌ Failed to initialize application:', error.message);
            process.exit(1);
        }
    });

    /**
     * Graceful Shutdown
     */
    const gracefulShutdown = () => {
        logger.info('Shutting down server...');
        server.close(async () => {
            logger.info('Server closed');
            await pool.end(); // Close DB pool
            process.exit(0);
        });

        // Timeout for forced exit
        setTimeout(() => {
            logger.error('Forcefully shutting down');
            process.exit(1);
        }, 10000);
    };

    process.on('SIGTERM', gracefulShutdown);
    process.on('SIGINT', gracefulShutdown);
};

startServer();
