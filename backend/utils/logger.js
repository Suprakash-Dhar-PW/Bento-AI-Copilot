/**
 * Structured Logger Utility
 */
const logger = {
  info: (module, message, ...meta) => {
    console.log(`[${module}] [INFO] ${new Date().toISOString()} - ${message}`, ...meta);
  },
  warn: (module, message, ...meta) => {
    console.warn(`[${module}] [WARN] ${new Date().toISOString()} - ${message}`, ...meta);
  },
  error: (module, message, ...meta) => {
    console.error(`[${module}] [ERROR] ${new Date().toISOString()} - ${message}`, ...meta);
  },
  debug: (module, message, ...meta) => {
    if (process.env.NODE_ENV === 'development') {
      console.debug(`[${module}] [DEBUG] ${new Date().toISOString()} - ${message}`, ...meta);
    }
  }
};

module.exports = logger;
