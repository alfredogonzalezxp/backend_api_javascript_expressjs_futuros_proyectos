const ApiResponse = require('../utils/apiResponse');

/**
 * GET HEALTH ENDPOINT
 * Acts as a simple health check to verify the server is running.
 * Responds with a success message and process.uptime(), which indicates
 * the number of seconds the server has been alive.
 */
const getHealth = (req, res) => {
    // ApiResponse.success acts as a standardized wrapper for all successful responses.
    // It takes 3 arguments here:
    // 1. 'res': The Express response object used to send data back to the client.
    // 2. { uptime: process.uptime() }: The actual data payload. process.uptime()
    //    returns the number of seconds the Node.js server has been running.
    // 3. 'System is healthy': A friendly message attached to the final JSON response.
    /*
    Returned information:
    {
      "statusCode": 200,
      "success": true,
      "message": "System is healthy",
      "data": {
        "uptime": 245.81
      }
    }
    
    
    */
    return ApiResponse.success(res, { uptime: process.uptime() }, 'System is healthy');
};

module.exports = { getHealth };
