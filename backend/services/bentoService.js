const bentoClient = require('../config/bentoClient');
const logger = require('../utils/logger');

/**
 * Bento SDK Service
 */
class BentoService {
  async getMarkets() {
    const response = await bentoClient.public.listDuels();
    const duels = response.items || response.data || response || [];

    logger.info('Bento', `Fetched ${duels.length} markets from Bento SDK`);

    const allowedSports = process.env.WHITELISTED_SPORTS 
      ? process.env.WHITELISTED_SPORTS.split(',').map(s => s.trim().toLowerCase()) 
      : ['football', 'cricket', 'basketball', 'tennis', 'baseball', 'formula 1', 'hockey', 'esports'];

    const minVolume = parseInt(process.env.MIN_VOLUME || '100', 10);

    // Only active prediction markets with sufficient volume
    let activeDuels = duels.filter((duel) => {
      const category = (duel.category || '').toLowerCase();
      const isAllowedSport = allowedSports.includes(category);
      const volume = duel.totalBetAmountUSDC || 0;

      return (
        duel &&
        (duel.duelId || duel.id) &&
        duel.status === -1 &&
        duel.betString &&
        duel.betString.trim() !== "" &&
        isAllowedSport &&
        volume >= minVolume
      );
    });

    logger.info('Bento', `Active sports markets meeting criteria: ${activeDuels.length}`);

    // Limit markets based on configuration
    const maxMarkets = parseInt(process.env.MAX_MARKETS || "15", 10);
    activeDuels = activeDuels.slice(0, maxMarkets);

    logger.info('Bento', `Returning ${activeDuels.length} markets for processing`);

    return activeDuels.map((duel) => {
      const duelId = duel.duelId || duel.id;
      const question = duel.betString || duel.description || "Unknown Question";
      const sport = duel.category || "General";
      const tournament = duel.tags?.[0] || "Unknown";
      const volume = duel.totalBetAmountUSDC || 0;
      const expiry = duel.endTime;

      return {
        duelId,
        question,
        sport,
        tournament,
        match: duel.description || "",
        status: duel.status,
        volume,
        expiry,
        endsIn: duel.endsIn,

        // Tiny object for Gemini - NO options, NO large description payload
        aiContext: {
          question,
          sport,
          tournament,
          volume,
          expiry
        }
      };
    });
  }

  async getMarket(duelId) {
    const response = await bentoClient.public.getMarketById({ duelId });
    return response.duel || response.data || response;
  }

  async estimateBet(marketId, prediction, amount) {
    const numericAmount = Number(amount);

    if (isNaN(numericAmount) || numericAmount <= 0) {
      const err = new Error("Amount must be greater than zero.");
      err.status = 400;
      throw err;
    }

    const estimate = await bentoClient.user.estimateBuy({
      duelId: marketId,
      amount: numericAmount.toString(),
      side: prediction.toLowerCase()
    });

    return {
      expectedPayout: estimate.shares_out || 0,
      fees: 0,
      slippage: estimate.price_impact || 0,
      odds: estimate.avg_price_paid ? Number((1 / estimate.avg_price_paid).toFixed(2)) : 0,
      impliedProbability: estimate.avg_price_paid || 0,
      estimatedReturn: estimate.shares_out || 0,
      wager: numericAmount,
      prediction
    };
  }

  async placeBet() {
    throw new Error("Not implemented");
  }
}

module.exports = new BentoService();