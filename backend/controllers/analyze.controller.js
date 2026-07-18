const reasoningService = require('../services/reasoning.service');

class AnalyzeController {
  async analyzeMarket(req, res) {
    // Set headers for Server-Sent Events (SSE)
    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');

    const sendEvent = (event, data) => {
      res.write(`event: ${event}\ndata: ${JSON.stringify(data)}\n\n`);
    };

    try {
      const { question, sport } = req.body;

      if (!question || !sport) {
        sendEvent('error', { message: 'Both "question" and "sport" are required fields.' });
        return res.end();
      }

      // Simulate a starting stage to keep the frontend API happy
      sendEvent('progress', { stage: 'Initializing AI research and evaluation...' });

      // Pass a minimal market object with just the provided details
      const analysis = await reasoningService.evaluateOpportunity({ question, sport }, question, sport);
      
      sendEvent('complete', analysis);
      res.end();
    } catch (error) {
      sendEvent('error', { message: 'Failed to analyze market', error: error.message });
      res.end();
    }
  }
}

module.exports = new AnalyzeController();
