const express = require('express');
const router = express.Router();
const analyzeController = require('../controllers/analyze.controller');

// @route   POST /api/analyze-market
// @desc    Analyze a market using Anakin AI (Mocked)
// @access  Public
router.post('/', analyzeController.analyzeMarket);

module.exports = router;
