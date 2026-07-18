const { ethers } = require('ethers');
const jwt = require('jsonwebtoken');
const crypto = require('crypto');

const JWT_SECRET = process.env.JWT_SECRET || 'bento_ai_copilot_super_secret_key_123';
const JWT_REFRESH_SECRET = process.env.JWT_REFRESH_SECRET || 'bento_ai_copilot_refresh_secret_key_456';

class AuthService {
  constructor() {
    // In a real application, you'd store nonces in a database (e.g. Redis/Mongo) associated with the wallet.
    // For this demonstration, we'll keep an in-memory store.
    this.nonceStore = new Map();
  }

  /**
   * Generates a unique nonce for a given wallet address.
   * @param {string} walletAddress 
   * @returns {string} The message to be signed
   */
  generateNonce(walletAddress) {
    const nonce = crypto.randomBytes(16).toString('hex');
    const message = `Welcome to Bento AI Copilot!\n\nPlease sign this message to verify your wallet ownership.\n\nNonce: ${nonce}`;
    
    this.nonceStore.set(walletAddress.toLowerCase(), message);
    return message;
  }

  /**
   * Verifies an EIP-191 signature.
   * @param {string} walletAddress 
   * @param {string} signature 
   * @returns {boolean} True if signature is valid
   */
  verifySignature(walletAddress, signature) {
    const addressKey = walletAddress.toLowerCase();
    const expectedMessage = this.nonceStore.get(addressKey);

    if (!expectedMessage) {
      throw new Error('Nonce not found. Please request a new nonce.');
    }

    try {
      const recoveredAddress = ethers.verifyMessage(expectedMessage, signature);
      
      if (recoveredAddress.toLowerCase() === addressKey) {
        // Clear nonce after successful verification to prevent replay attacks
        this.nonceStore.delete(addressKey);
        return true;
      }
      return false;
    } catch (error) {
      console.error('Signature verification failed:', error.message);
      return false;
    }
  }

  /**
   * Generates JWT tokens.
   * @param {string} walletAddress 
   * @returns {Object} Access and Refresh tokens
   */
  generateTokens(walletAddress) {
    const payload = { address: walletAddress.toLowerCase() };

    const accessToken = jwt.sign(payload, JWT_SECRET, { expiresIn: '15m' });
    const refreshToken = jwt.sign(payload, JWT_REFRESH_SECRET, { expiresIn: '7d' });

    return { accessToken, refreshToken };
  }

  /**
   * Verifies a refresh token and generates a new access token.
   * @param {string} token 
   * @returns {string} New Access Token
   */
  verifyRefreshToken(token) {
    try {
      const decoded = jwt.verify(token, JWT_REFRESH_SECRET);
      const payload = { address: decoded.address };
      return jwt.sign(payload, JWT_SECRET, { expiresIn: '15m' });
    } catch (error) {
      throw new Error('Invalid or expired refresh token');
    }
  }
}

module.exports = new AuthService();
