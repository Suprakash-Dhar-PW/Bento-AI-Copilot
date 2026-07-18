const { createBentoSdk, walletAuthProvider } = require('@bento.fun/sdk');

// We use a dummy wallet provider since we are not authenticating user wallets 
// on the backend. This backend is primarily for reading public market data 
// and providing estimates.
const dummyAuth = walletAuthProvider(() => ({})); 

// Initialize the official Bento SDK
const bentoClient = createBentoSdk({
  apiKey: process.env.BENTO_BUILDER_API_KEY,
  baseUrl: process.env.BENTO_URL || process.env.BENTO_API_URL || 'https://api.bento.fun',
  auth: dummyAuth,
});

module.exports = bentoClient;
