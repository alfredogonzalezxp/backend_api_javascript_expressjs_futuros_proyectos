/**
 * DATABASE INITIALIZER
 * Ensures the database schema is present and seeds initial data.
 */
const bcrypt = require('bcrypt');
const logger = require('./logger');

const initializeDB = async (pool) => {
    // SQL for creating the users table if it doesn't already exist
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
        // Create table
        await pool.query(createUserTable);
        logger.info('✅ Users table ensured');

        /**
         * INITIAL SEEDING
         * Creates a default admin user if the table is empty.
         */
        const adminEmail = 'admin@system.com';
        const checkAdmin = await pool.query('SELECT * FROM users WHERE email = $1', [adminEmail]);

        if (checkAdmin.rows.length === 0) {
            // '10' is the SALT ROUNDS (Cost Factor). 
            // It determines how much computational power is needed to hash the password.
            // 10 is the standard balance between security and speed.
            const hashedPassword = await bcrypt.hash('Admin123!', 10);
            // This is the SQL command to add the admin user.
            // We use $1, $2, $3, $4 as placeholders for security (prevents SQL Injection).
            // The real values are passed in the array on the next line.
            const seedAdmin = `
        INSERT INTO users (nombre, email, password, rol)
        VALUES ($1, $2, $3, $4)
      `;
            await pool.query(seedAdmin, ['Admin System', adminEmail, hashedPassword, 'Admin']);
            logger.info('👤 Initial Admin user seeded');
        } else {
            logger.info('ℹ️ Admin user already exists, skipping seed');
        }
    } catch (error) {
        logger.error('❌ Database initialization error:', error.message);
        throw error;
    }
};

module.exports = initializeDB;