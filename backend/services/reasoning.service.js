const axios = require('axios');
const logger = require('../utils/logger');

/**
 * AI Reasoning Service
 * Handles comprehensive market research and evaluation using Groq.
 */
class ReasoningService {
  constructor() {
    this.apiKey = process.env.GROQ_API_KEY;
    this.modelName = process.env.GROQ_MODEL || "llama3-70b-8192";
    
    if (this.apiKey) {
      logger.info('AI', `Using Groq model: ${this.modelName}`);
    }
  }

  async sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  async makeGroqRequest(messages, requireJson = false) {
    const payload = {
      model: this.modelName,
      messages: messages,
    };

    if (requireJson) {
      payload.response_format = { type: "json_object" };
    }

    const response = await axios.post("https://api.groq.com/openai/v1/chat/completions", payload, {
      headers: {
        "Authorization": `Bearer ${this.apiKey}`,
        "Content-Type": "application/json"
      }
    });

    return response.data.choices[0].message.content;
  }

  /**
   * Tests the AI connection by sending a simple prompt.
   */
  async testGeminiConnection() {
    if (!this.apiKey) {
      logger.error('AI', 'GROQ_API_KEY is missing or invalid. Cannot test connection.');
      return false;
    }
    
    try {
      logger.info('AI', 'Testing Groq API connection...');
      const result = await this.makeGroqRequest([{ role: "user", content: "Hello" }]);
      logger.info('AI', 'Groq API connection successful.', result.trim());
      return true;
    } catch (error) {
      const errorMsg = error.response && error.response.data ? JSON.stringify(error.response.data) : (error.message || error);
      logger.error('AI', 'Groq API connection failed.', errorMsg);
      
      if (error.response && error.response.status === 429) {
        await this.handleRateLimitWait(error);
      }
      return false;
    }
  }

  /**
   * Helper to wait when rate limited.
   */
  async handleRateLimitWait(error) {
    let retryDelaySecs = 10; // Default fallback delay
    
    // Attempt to extract delay from headers if Groq provides it
    if (error.response && error.response.headers) {
       const retryAfter = error.response.headers['retry-after'];
       if (retryAfter) {
           retryDelaySecs = parseInt(retryAfter, 10) || 10;
       }
    }
    
    const delayMs = (retryDelaySecs + 2) * 1000; // Add 2s buffer
    logger.warn('AI', `Rate limited (429). Waiting ${delayMs / 1000} seconds before retrying...`);
    await this.sleep(delayMs);
  }

  /**
   * Evaluates the opportunity by performing AI research and scoring.
   * @param {Object} market The raw market object
   * @param {string} question The market question
   * @param {string} sport The category/sport
   */
  async evaluateOpportunity(market, question, sport) {
    if (!this.apiKey) {
      throw new Error('GROQ_API_KEY is missing. AI Reasoning cannot proceed.');
    }

    const marketContext = {
      question,
      sport,
      tournament: market.tournament || market.tags?.[0] || 'Unknown',
      volume: market.volume || market.totalBetAmountUSDC || 0,
      expiry: market.expiry || market.endTime || null
    };

    const prompt = `You are a professional prediction market analyst and hedge fund researcher.
Analyze the following prediction market and provide an objective evaluation of the expected value and risk.

Market Details:
${JSON.stringify(marketContext)}

Return STRICT JSON adhering to this schema exactly. DO NOT include markdown formatting or explanation outside the JSON.
{
  "confidence": <integer between 0 and 100>,
  "expectedValue": "<string: High, Medium, or Low>",
  "risk": "<string: High, Medium, or Low>",
  "recommendation": "<string: Strong Buy, Buy, Hold, or Avoid>",
  "opportunityScore": <integer between 0 and 100>,
  "reasons": ["<string: reason 1>", "<string: reason 2>"],
  "summary": "<string: a one sentence summary of the analysis>"
}`;

    const maxAttempts = parseInt(process.env.MAX_AI_RETRIES || '2', 10);
    let attempt = 0;

    while (attempt < maxAttempts) {
      attempt++;
      try {
        logger.info('AI', `Calling Groq (Attempt ${attempt}/${maxAttempts})...`);
        
        let responseText = await this.makeGroqRequest([{ role: "user", content: prompt }], true);
        
        // Strip markdown if the LLM ignores the prompt instructions
        const jsonStartIndex = responseText.indexOf('{');
        const jsonEndIndex = responseText.lastIndexOf('}');
        
        if (jsonStartIndex !== -1 && jsonEndIndex !== -1) {
          responseText = responseText.substring(jsonStartIndex, jsonEndIndex + 1);
        }
        
        const parsedJson = JSON.parse(responseText);

        if (!parsedJson.summary) {
          parsedJson.summary = parsedJson.reasons && parsedJson.reasons.length > 0 ? parsedJson.reasons[0] : "Analysis complete.";
        }

        logger.info('AI', 'Groq Analysis Success');
        return parsedJson;

      } catch (error) {
        logger.error('AI', `Groq Attempt ${attempt}/${maxAttempts} failed.`, error.message || error);
        
        if (attempt >= maxAttempts) {
          logger.error('AI', `Groq failed after ${attempt} attempts. Throwing error to skip market.`);
          throw error;
        }

        if (error.response && error.response.status === 429) {
          await this.handleRateLimitWait(error);
        } else {
          const backoff = Math.pow(2, attempt) * 1000;
          logger.warn('AI', `Waiting ${backoff / 1000} seconds before exponential backoff retry...`);
          await this.sleep(backoff);
        }
      }
    }
  }

  /**
   * Provides conversational chat over the backend opportunities data.
   * @param {Array} history Array of chat messages
   * @param {string} userMessage The new user message
   * @param {Array} contextData The top ranked opportunities to use as context
   */
  async chatWithAI(history, userMessage, contextData) {
    if (!this.apiKey) {
      return "AI chat is currently unavailable because GROQ_API_KEY is not configured properly.";
    }

    try {
      // Summarize context data to save tokens (limit to top 5)
      const top5 = contextData.slice(0, 5).map(opp => ({
        q: opp.question,
        score: opp.score,
        rec: opp.recommendation,
        reason: opp.summary
      }));

      const systemContext = `You are an elite AI Market Copilot and Hedge Fund Analyst for prediction markets on Bento.fun.
        
Current Top Opportunities Context (Scanned Market Database Summary):
${JSON.stringify(top5)}`;

      const messages = [{ role: "system", content: systemContext }];
      
      // Convert history format if necessary
      if (history && Array.isArray(history)) {
          for (let msg of history) {
              let mappedRole = msg.role;
              if (mappedRole === 'model') mappedRole = 'assistant';
              // Ensure we have a valid role and string content
              messages.push({ 
                  role: mappedRole, 
                  content: typeof msg.content === 'string' ? msg.content : (msg.parts ? msg.parts[0].text : JSON.stringify(msg.content))
              });
          }
      }
      
      messages.push({ role: "user", content: userMessage });

      const reply = await this.makeGroqRequest(messages, false);
      return reply;
      
    } catch (error) {
      logger.error('Chat', 'Chat AI failed:', error.message || error);
      return "I'm having trouble analyzing the markets right now. Please try again in a moment.";
    }
  }
}

module.exports = new ReasoningService();
