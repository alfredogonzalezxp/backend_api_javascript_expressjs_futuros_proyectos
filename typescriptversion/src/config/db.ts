import { Pool } from 'pg';
import env from './env';
import logger from './logger';

/**
 * Configure PostgreSQL connection pool.
 */
export const pool = new Pool({
    connectionString: env.DATABASE_URL,
});

/**
 * Verifies database connection.
 */
export const connectDB = async (): Promise<void> => {
    try {
        const client = await pool.connect();
        logger.info('💾 PostgreSQL connected successfully (TypeScript)');
        client.release();
    } catch (error: any) {
        logger.error(`❌ PostgreSQL connection error: ${error.message}`);
        process.exit(1);
    }
};

export default { connectDB, pool };
