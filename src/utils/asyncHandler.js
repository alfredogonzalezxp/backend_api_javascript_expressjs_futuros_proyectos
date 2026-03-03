/**
 * ASYNC HANDLER WRAPPER
 * Wraps express route handlers to automatically catch any rejected promises
 * and pass them to the global error middleware via 'next()'.
 * Eliminates the need for 'try/catch' blocks in every controller.
 */
const asyncHandler = (fn) => (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
};

module.exports = asyncHandler;
