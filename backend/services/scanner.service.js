const bentoService = require('./bentoService');
const reasoningService = require('./reasoning.service');
const logger = require('../utils/logger');
const fs = require('fs').promises;
const path = require('path');

const REPORTS_FILE = path.join(__dirname, '../data/reports.json');

const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

class ScannerService {
  constructor() {
    // In-memory cache of scanned opportunities. 
    // Key: marketId, Value: { ...data, expiresAt }
    this.opportunities = new Map();
    this.previousScores = new Map(); // Track previous scores for Biggest Movers
    this.isScanning = false;
  }

  /* Triggers a background scan of all active markets. */
  async triggerScan() {
    if (this.isScanning) {
      logger.warn('Scanner', 'Scan already in progress. Ignoring trigger.');
      return { status: 'scanning_already_in_progress' };
    }

    this.isScanning = true;

    try {
      if (!this.hasTestedConnection) {
        await reasoningService.testGeminiConnection();
        this.hasTestedConnection = true;
      }

      logger.info('Scanner', 'Fetching markets from Bento...');
      const allMarkets = await bentoService.getMarkets();
      
      const now = Date.now();
      const cacheDuration = parseInt(process.env.CACHE_DURATION || '3600000', 10);

      // Clean expired cache entries
      for (const [marketId, item] of this.opportunities.entries()) {
        if (now > item.expiresAt) {
          this.opportunities.delete(marketId);
        }
      }

      const newMarkets = allMarkets.filter(m => !this.opportunities.has(m.duelId));
      logger.info('Scanner', `Found ${allMarkets.length} total valid markets, ${newMarkets.length} are new/uncached.`);

      const keywordsToSkip = ['demo', 'dependency', 'exploit', 'strava', 'swipebet', 'test'];
      const seenQuestions = new Set();
      
      const filteredMarkets = newMarkets.filter(market => {
        const questionText = market.question || market.name || '';
        const lowerQuestion = questionText.toLowerCase().trim();
        
        if (!lowerQuestion) return false;
        
        // Ignore duplicate questions
        if (seenQuestions.has(lowerQuestion)) return false;
        seenQuestions.add(lowerQuestion);

        // Skip invalid/test markets
        for (const word of keywordsToSkip) {
          if (lowerQuestion.includes(word)) return false;
        }
        
        return true;
      });

      const maxMarkets = parseInt(process.env.MAX_MARKETS || '15', 10);
      const marketsToProcess = filteredMarkets.slice(0, maxMarkets);

      if (marketsToProcess.length === 0) {
        logger.info('Scanner', 'No new markets to process.');
      } else {
        logger.info('Scanner', `Selected ${marketsToProcess.length} markets for Gemini analysis.`);
      }

      const delay = parseInt(process.env.SCAN_DELAY_MS || '5000', 10);

      // Process strictly sequentially
      for (let i = 0; i < marketsToProcess.length; i++) {
        const market = marketsToProcess[i];
        const question = market.question || 'Prediction Question';
        const sport = market.sport || 'Sports';

        logger.info('Scanner', `Scanning ${i + 1}/${marketsToProcess.length}: [${market.duelId}] ${question}`);

        try {
          // Pass only the optimized aiContext payload
          const analysis = await reasoningService.evaluateOpportunity(market.aiContext, question, sport);

          const marketId = market.duelId;
          if (this.opportunities.has(marketId)) {
            this.previousScores.set(marketId, this.opportunities.get(marketId).score);
          }

          // Strict assignment to memory cache, only on success
          this.opportunities.set(marketId, {
            id: marketId,
            duelId: marketId,
            sport: sport,
            tournament: market.tournament || 'TBA',
            match: market.match || 'TBA',
            question: question,
            score: Math.round(analysis.opportunityScore || 0),
            confidence: Math.round(analysis.confidence || 0),
            risk: analysis.risk || 'Medium',
            expectedValue: analysis.expectedValue || 'Unknown',
            recommendation: analysis.recommendation || 'Avoid',
            summary: analysis.summary || 'No summary available.',
            reasons: analysis.reasons || [],
            lastScanned: new Date().toISOString(),
            expiresAt: Date.now() + cacheDuration,
            _success: true
          });
          logger.info('Scanner', `Successfully cached market ${marketId}`);

        } catch (err) {
          logger.error('Scanner', `Failed to analyze market ${market.duelId}. Skipping entirely.`);
          // Do NOT save fallback data, simply skip.
        }

        // Wait before processing the next one
        if (i < marketsToProcess.length - 1) {
          logger.debug('Scanner', `Waiting ${delay / 1000} seconds before next request...`);
          await sleep(delay);
        }
      }

    } catch (err) {
      logger.error('Scanner', 'Scanner encountered a fatal error:', err);
    } finally {
      this.isScanning = false;
      logger.info('Scanner', 'Background scan finished.');
    }

    return { status: 'scan_completed' };
  }

  /**
   * Retrieves the currently ranked opportunities from the in-memory store.
   */
  getRankedOpportunities() {
    const now = Date.now();
    const list = Array.from(this.opportunities.values())
      // Filter out expired items and failed scans (though failed shouldn't be here anymore)
      .filter(item => item._success && item.expiresAt > now)
      // Sort by highest opportunity score first
      .sort((a, b) => b.score - a.score);

    return list;
  }

  /**
   * Generates a "Today's AI Report" daily feed aggregating the opportunities.
   */
  generateDailyReport() {
    const list = this.getRankedOpportunities();

    const top5 = list.slice(0, 5);
    const highestEV = list
      .filter(opp => opp.expectedValue && opp.expectedValue.toLowerCase().includes('high'))
      .sort((a, b) => b.score - a.score)
      .slice(0, 5);
    const safestBets = list
      .filter(opp => opp.risk && opp.risk.toLowerCase().includes('low'))
      .sort((a, b) => (b.confidence || 0) - (a.confidence || 0))
      .slice(0, 5);
    const undervalued = list
      .filter(opp => opp.risk && !opp.risk.toLowerCase().includes('low'))
      .sort((a, b) => b.score - a.score)
      .slice(0, 5);
    const biggestMovers = list
      .filter(opp => this.previousScores.has(opp.duelId) || opp.score > 80)
      .sort((a, b) => {
        const deltaA = this.previousScores.has(a.duelId) ? Math.abs(a.score - this.previousScores.get(a.duelId)) : 10;
        const deltaB = this.previousScores.has(b.duelId) ? Math.abs(b.score - this.previousScores.get(b.duelId)) : 10;
        return deltaB - deltaA;
      })
      .slice(0, 5);
    const watchlist = list
      .filter(opp => opp.expectedValue && opp.expectedValue.toLowerCase().includes('high') && !opp.risk.toLowerCase().includes('low'))
      .sort((a, b) => b.score - a.score)
      .slice(0, 5);
    const monitoring = list
      .filter(opp => (opp.confidence || 0) >= 80 && opp.score >= 70)
      .sort((a, b) => (b.confidence || 0) - (a.confidence || 0))
      .slice(0, 5);

    const sportCounts = {};
    list.forEach(opp => {
      const sport = opp.sport || 'Sports';
      sportCounts[sport] = (sportCounts[sport] || 0) + 1;
    });

    const trendingSports = Object.entries(sportCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 3)
      .map(([sport, count]) => ({ sport, count }));

    return {
      top5,
      highestEV,
      safestBets,
      undervalued,
      biggestMovers,
      aiWatchlist: watchlist,
      marketsWorthMonitoring: monitoring,
      trendingSports,
      generatedAt: new Date().toISOString()
    };
  }

  /**
   * Archives the current Daily Report to disk.
   */
  async archiveDailyReport() {
    try {
      const report = this.generateDailyReport();
      let reports = [];

      try {
        const data = await fs.readFile(REPORTS_FILE, 'utf8');
        reports = JSON.parse(data);
      } catch (err) {
        // File doesn't exist yet
      }

      reports.push(report);
      await fs.writeFile(REPORTS_FILE, JSON.stringify(reports, null, 2), 'utf8');
      logger.info('Scanner', `Archived daily report at ${report.generatedAt}`);
      return report;
    } catch (err) {
      logger.error('Scanner', 'Failed to archive daily report:', err);
      throw err;
    }
  }

  /**
   * Retrieves all historical reports from disk.
   */
  async getHistoricalReports() {
    try {
      const data = await fs.readFile(REPORTS_FILE, 'utf8');
      return JSON.parse(data);
    } catch (err) {
      return [];
    }
  }
}

module.exports = new ScannerService();
