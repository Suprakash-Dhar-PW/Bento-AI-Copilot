const express = require('express');
const router = express.Router();
const scannerController = require('../controllers/scanner.controller');

// @route   GET /api/opportunities
// @desc    Get the ranked list of AI-discovered opportunities
// @access  Public
router.get('/', scannerController.getOpportunities);

// @route   GET /api/opportunities/report
// @desc    Get the Daily Opportunity Feed categorized for dashboard cards (Latest)
// @access  Public
router.get('/report', scannerController.getDailyReport);

// @route   GET /api/opportunities/reports/history
// @desc    Get all historical Daily Opportunity Feeds
// @access  Public
router.get('/reports/history', scannerController.getHistoricalReports);

// @route   POST /api/opportunities/scan
// @desc    Trigger a background scan of all markets
// @access  Public (or protected depending on design)
router.post('/scan', scannerController.triggerScan);

module.exports = router;
