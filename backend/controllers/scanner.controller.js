const scannerService = require('../services/scanner.service');
const logger = require('../utils/logger');

class ScannerController {
  /**
   * Get ranked opportunities
   */
  async getOpportunities(req, res, next) {
    try {
      const opportunities = scannerService.getRankedOpportunities();

      res.status(200).json({
        success: true,
        count: opportunities.length,
        isScanning: scannerService.isScanning,
        data: opportunities.slice(0, 10),
        message: 'Top opportunities retrieved successfully'
      });

    } catch (error) {
      logger.error('Scanner', 'Error retrieving opportunities:', error);
      next(error);
    }
  }

  /**
   * Generate Today's AI Report
   */
  async getDailyReport(req, res, next) {
    try {
      const report = scannerService.generateDailyReport();

      res.status(200).json({
        success: true,
        data: {
          "Today's AI Report": {
            "Top 5 Opportunities": report.top5,
            "Highest Expected Value": report.highestEV,
            "Lowest Risk Bets": report.safestBets,
            "Most Undervalued Markets": report.undervalued,
            "Biggest Movers": report.biggestMovers,
            "AI Watchlist": report.aiWatchlist,
            "Markets Worth Monitoring": report.marketsWorthMonitoring,
            "Trending Sports": report.trendingSports,
            "Generated At": report.generatedAt
          }
        },
        message: 'Daily report generated successfully'
      });

    } catch (error) {
      logger.error('Scanner', 'Error generating daily report:', error);
      next(error);
    }
  }

  /**
   * Historical Reports
   */
  async getHistoricalReports(req, res, next) {
    try {
      const reports = await scannerService.getHistoricalReports();

      res.status(200).json({
        success: true,
        count: reports.length,
        data: reports,
        message: 'Historical reports retrieved successfully'
      });

    } catch (error) {
      logger.error('Scanner', 'Error retrieving historical reports:', error);
      next(error);
    }
  }

  /**
   * Trigger Background Scan
   */
  async triggerScan(req, res, next) {
    try {
      // Prevent duplicate scans
      if (scannerService.isScanning) {
        logger.warn('Scanner', 'Scan rejected: Already in progress.');
        return res.status(409).json({
          success: false,
          message: 'A scan is already in progress.'
        });
      }

      logger.info('Scanner', 'API trigger: Starting background scan.');

      // Start background scan
      scannerService.triggerScan()
        .then(() => {
          logger.info('Scanner', 'Background scan completed successfully via API trigger.');
        })
        .catch((err) => {
          logger.error('Scanner', 'Background scan failed via API trigger:', err.message);
        });

      return res.status(202).json({
        success: true,
        message: 'Background scan started.',
        isScanning: true
      });

    } catch (error) {
      logger.error('Scanner', 'Error triggering scan:', error);
      next(error);
    }
  }
}

module.exports = new ScannerController();