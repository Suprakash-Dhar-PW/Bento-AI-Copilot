const bentoService = require('../services/bentoService');
const { isBentoSdkError } = require('@bento.fun/sdk');
const ApiError = require('../utils/ApiError');

class MarketsController {
  async getMarkets(req, res, next) {
    try {
      const markets = await bentoService.getMarkets();
      res.setHeader('Cache-Control', 'public, max-age=30');
      res.status(200).json({
        success: true,
        data: markets,
      });
    } catch (error) {
      if (isBentoSdkError(error)) {
        console.error(`Bento SDK Error in getMarkets:`, error.message);
      }
      next(error);
    }
  }

  async estimateBet(req, res, next) {
    try {
      const { duelId } = req.params;
      const { prediction, amount } = req.body;

      if (!prediction || amount === undefined) {
        throw new ApiError(400, 'Both "prediction" and "amount" are required in the request body.');
      }

      const estimation = await bentoService.estimateBet(duelId, prediction, Number(amount));

      res.status(200).json({
        success: true,
        data: estimation,
      });
    } catch (error) {
      if (isBentoSdkError(error)) {
        console.error(`Bento SDK Error in estimateBet:`, error.message);
      }
      next(error);
    }
  }
}

module.exports = new MarketsController();
