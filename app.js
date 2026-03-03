/**
 * EXPRESS APPLICATION SETUP
 * Coordinates middlewares, security headers, logging, and routing.
 */
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const pinoHttp = require('pino-http');

const env = require('./src/config/env');
const logger = require('./src/config/logger');
const routes = require('./src/routes/index.routes');
const errorMiddleware = require('./src/middlewares/error.middleware');
const notFoundMiddleware = require('./src/middlewares/notFound.middleware');

const app = express();

/**
 * GLOBAL MIDDLEWARES
 * - helmet: Secures the app by setting various HTTP headers.
 * - cors: Controls which domains can access the API.
 * - json: Parses incoming JSON request bodies.
 * - pinoHttp: Attaches pino logger to every request/response.
 */
app.use(helmet());
app.use(cors({
    origin: env.ALLOWED_ORIGINS.split(','),
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization'],
}));
// Allows the application to parse/read JSON data sent in the request body
app.use(express.json());

// Allows the application to parse data sent from HTML forms
app.use(express.urlencoded({ extended: true }));

// Automatically logs all incoming HTTP requests and their responses
app.use(pinoHttp({ logger }));

// Morgan for development logging (prettier console output)
if (process.env.NODE_ENV === 'development') {
    app.use(morgan('dev'));
}

/**
 * API ROUTES
 * All routes are prefixed with /api (e.g., /api/health, /api/users/login)
 */
app.use('/api', routes);
/**
 * ERROR & NOT FOUND HANDLING
 * These must be the last middlewares in the chain.
 */
app.use(notFoundMiddleware); // 404 handler
app.use(errorMiddleware);    // Global error handler

module.exports = app;
