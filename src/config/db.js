/**
 * DATABASE CONFIGURATION
 * 
 * FROM WHERE IS THIS? 
 * This comes from the 'pg' (node-postgres) library installed via npm.
 * It is the driver that allows Node.js to communicate with PostgreSQL.
 */
const { Pool } = require('pg');
const env = require('./env');
const logger = require('./logger');

/**
 * CONNECTION POOL
 * A connection pool is a cache of database connections that are kept open and reused.
 * Instead of creating a new connection for every request (which is slow), 
 * we "borrow" one from this pool and return it when done.
 */
const pool = new Pool({
    // THE "ADDRESS": This is the URL used to find and log into the database.
    // It's loaded from the .env file for security.
    // WHY ':' INSTEAD OF '='? Because this is a JavaScript Object property, not a variable.
    connectionString: env.DATABASE_URL,
});

/**
 * CONNECT DB
 * Verifies the connection to the database.
 * This is called during server startup.
 */
const connectDB = async () => {
    try {
        const client = await pool.connect();
        logger.info('💾 PostgreSQL connected successfully');
        client.release();
    } catch (error) {
        logger.error('❌ PostgreSQL connection error:', error.message);
        process.exit(1);
    }
};

module.exports = { connectDB, pool };
