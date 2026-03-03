/**
 * SERVER ENTRY POINT
 * Responsible for starting the HTTP server, initializing the database,
 * and handling graceful shutdowns.
 */
const app = require('./app');
const env = require('./src/config/env');
const logger = require('./src/config/logger');
const { connectDB, pool } = require('./src/config/db');
const initializeDB = require('./src/config/dbInitializer');

/**
 * START THE SERVER
 * This is the line that actually turns the server ON and 
 * starts listening for requests on the specified port.
 * 
 * WHY ASYNC?
 * The 'async' keyword allows us to use 'await' inside the function.
 * This ensures the server waits for the database to connect and initialize 
 * before it starts accepting requests.
 */
const server = app.listen(env.PORT, async () => {
    await connectDB();
    await initializeDB(pool);
    logger.info(`🚀 Server running in ${env.NODE_ENV} mode on port ${env.PORT}`);
});

// Graceful shutdown
// This is an ARROW FUNCTION. It's a modern way to write functions in JavaScript.
const gracefulShutdown = () => {
    logger.info('Shutting down server...');

    // server.close() tells the server to stop accepting new connections
    // and finish existing ones before shutting down.
    // The 'server' variable comes from line 21 where we ran app.listen().
    server.close(() => {
        logger.info('Server closed');
        process.exit(0);
    });

    // FAIL-SAFE (Plan B): Force shutdown after 10s if the server gets stuck
    // closing active connections or database tasks.
    setTimeout(() => {
        logger.error('Could not close connections in time, forcefully shutting down');
        process.exit(1);
    }, 10000);
};

// These lines call 'gracefulShutdown' when the operating system tells the server to stop.
// SIGTERM: Sent by system (Docker/Cloud)
// SIGINT: Sent when you press Ctrl+C in the terminal
process.on('SIGTERM', gracefulShutdown);
process.on('SIGINT', gracefulShutdown);