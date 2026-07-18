require('dotenv').config();
const express = require('express');
const cors = require('cors');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Global Request Logging Middleware
app.use((req, res, next) => {
  const start = Date.now();
  res.on('finish', () => {
    const duration = Date.now() - start;
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.originalUrl} ${res.statusCode} ${duration}ms`);
  });
  next();
});

// Routes
const authRoutes = require('./routes/auth.routes');
const healthRoutes = require('./routes/health.routes');
const marketsRoutes = require('./routes/markets.routes');
const analyzeRoutes = require('./routes/analyze.routes');
const scannerRoutes = require('./routes/scanner.routes');
const chatRoutes = require('./routes/chat.routes');

app.use('/api/auth', authRoutes);
app.use('/api/health', healthRoutes);
app.use('/api/markets', marketsRoutes);
app.use('/api/analyze-market', analyzeRoutes);
app.use('/api/opportunities', scannerRoutes);
app.use('/api/chat', chatRoutes);

// Base route
app.get('/', (req, res) => {
  res.send('Bento AI Copilot Backend API');
});

const logger = require('./utils/logger');
const errorHandler = require('./middlewares/errorHandler');

app.use(errorHandler);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  logger.info('Server', `Server running in ${process.env.NODE_ENV} mode on port ${PORT}`);

  // Automated background scanning setup
  const scannerService = require('./services/scanner.service');
  
  // 1. Trigger initial background scan on startup
  logger.info('Scanner', 'Initiating initial background market scan...');
  scannerService.triggerScan().catch(err => {
    logger.error('Scanner', 'Failed to start initial background scan:', err);
  });

  // 2. Schedule rescans every 30 minutes (30 * 60 * 1000 = 1800000 ms)
  setInterval(() => {
    logger.info('Scanner', 'Initiating scheduled background market rescan...');
    scannerService.triggerScan().catch(err => {
      logger.error('Scanner', 'Failed to run scheduled background scan:', err);
    });
  }, 1800000);

  // 3. Schedule daily report archival every 24 hours (24 * 60 * 60 * 1000 = 86400000 ms)
  setInterval(() => {
    logger.info('Scanner', 'Initiating scheduled daily report archival...');
    scannerService.archiveDailyReport().catch(err => {
      logger.error('Scanner', 'Failed to archive daily report:', err);
    });
  }, 86400000);
});
