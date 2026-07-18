const reasoningService = require('../services/reasoning.service');
const scannerService = require('../services/scanner.service');
const logger = require('../utils/logger');
const ApiError = require('../utils/ApiError');

class ChatController {
  async handleChat(req, res, next) {
    try {
      const { message, history } = req.body;

      if (!message) {
        throw new ApiError(400, 'Message is required');
      }

      logger.info('Chat', `Received chat message from user.`);

      // Pass only the top 5 opportunities to avoid token bloat
      const opportunities = scannerService.getRankedOpportunities().slice(0, 5);
      
      const reply = await reasoningService.chatWithAI(history, message, opportunities);

      logger.info('Chat', `Successfully generated AI response.`);

      res.status(200).json({
        success: true,
        reply
      });
    } catch (error) {
      logger.error('Chat', 'Failed to handle chat:', error);
      next(error);
    }
  }
}

module.exports = new ChatController();
