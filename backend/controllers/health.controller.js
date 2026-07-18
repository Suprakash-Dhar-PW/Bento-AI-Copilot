const healthService = require('../services/health.service');
const ApiError = require('../utils/ApiError');

/**
 * Health Controller
 * Handles HTTP requests for system health
 */
class HealthController {
  getHealth(req, res, next) {
    try {
      const status = healthService.checkSystemStatus();
      res.status(200).json({
        success: true,
        data: status,
        message: 'System is running smoothly.',
      });
    } catch (error) {
      next(new ApiError(500, `System health check failed: ${error.message}`));
    }
  }
}

module.exports = new HealthController();
