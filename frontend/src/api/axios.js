import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:5000/api',
  timeout: 10000,
});

// Configure Retries
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const config = error.config;
    
    // If config does not exist or the retry option is not set, reject
    if (!config || !config.retry) {
      return Promise.reject(error);
    }
    
    // Set the variable for keeping track of the retry count
    config.__retryCount = config.__retryCount || 0;
    
    // Check if we've maxed out the total number of retries
    if (config.__retryCount >= config.retry) {
      return Promise.reject(error);
    }
    
    // Only retry GET requests (idempotent)
    if (config.method !== 'get') {
      return Promise.reject(error);
    }

    // Increase the retry count
    config.__retryCount += 1;
    
    // Create new promise to handle exponential backoff
    const backoff = new Promise((resolve) => {
      setTimeout(() => {
        resolve();
      }, config.retryDelay || 1000 * config.__retryCount);
    });
    
    // Return the promise in which recalls axios to retry the request
    await backoff;
    return api(config);
  }
);

export default api;
