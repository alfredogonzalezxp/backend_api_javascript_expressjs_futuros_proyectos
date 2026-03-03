/**
 * MAIN API ROUTER
 * Aggregates all specific route modules (auth, users, health, etc.)
 * under a single entry point.
 */
const express = require('express');
const router = express.Router();

const healthRoutes = require('./health.routes');
const userRoutes = require('./user.routes');

// Mount feature routes
router.use('/health', healthRoutes);
router.use('/users', userRoutes);

module.exports = router;
