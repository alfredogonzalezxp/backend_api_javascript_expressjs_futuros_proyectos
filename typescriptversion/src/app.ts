import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import pinoHttp from 'pino-http';

import env from './config/env';
import logger from './config/logger';
import routes from './routes/index.routes';
import errorMiddleware from './middlewares/error.middleware';
import notFoundMiddleware from './middlewares/notFound.middleware';

const app = express();

// Security Middlewares
app.use(helmet());
app.use(cors({
    origin: env.ALLOWED_ORIGINS.split(','),
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization'],
}));

// Request Parsing
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Logging
app.use(pinoHttp({ logger }));
if (env.NODE_ENV === 'development') {
    app.use(morgan('dev'));
}

// Routes
app.use('/api', routes);

// Error Handling
app.use(notFoundMiddleware);
app.use(errorMiddleware);

export default app;
