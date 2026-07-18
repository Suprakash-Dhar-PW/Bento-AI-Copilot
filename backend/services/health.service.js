/**
 * Health Service
 * Handles business logic related to system health
 */

class HealthService {
  checkSystemStatus() {
    return {
      status: 'ok',
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
      memoryUsage: process.memoryUsage(),
    };
  }
}

module.exports = new HealthService();
