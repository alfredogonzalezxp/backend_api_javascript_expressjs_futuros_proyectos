import bcrypt from 'bcrypt';
import { Pool } from 'pg';
import logger from './logger';

/**
 * Initializes the database schema and seeds default data.
 * @param pool The PostgreSQL connection pool.
 */
export const initializeDB = async (pool: Pool): Promise<void> => {
    const createUserTable = `
    CREATE TABLE IF NOT EXISTS users (
      id SERIAL PRIMARY KEY,
      nombre VARCHAR(255) NOT NULL,
      email VARCHAR(255) UNIQUE NOT NULL,
      password VARCHAR(255) NOT NULL,
      rol VARCHAR(50) NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
  `;

    try {
        // 1. Create table if not exists
        await pool.query(createUserTable);
        logger.info('✅ Users table ensured (TypeScript)');

        // 2. Seed initial data
        const adminEmail = 'admin@system.com';
        const checkAdmin = await pool.query('SELECT * FROM users WHERE email = $1', [adminEmail]);

        if (checkAdmin.rows.length === 0) {
            const hashedPassword = await bcrypt.hash('Admin123!', 10);
            const seedAdmin = `
        INSERT INTO users (nombre, email, password, rol)
        VALUES ($1, $2, $3, $4)
      `;
            await pool.query(seedAdmin, ['Admin System', adminEmail, hashedPassword, 'Admin']);
            logger.info('👤 Initial Admin user seeded (TypeScript)');
        } else {
            logger.info('ℹ️ Admin user already exists, skipping seed');
        }
    } catch (error: any) {
        logger.error('❌ Database initialization error:', error.message);
        throw error;
    }
};

export default initializeDB;
