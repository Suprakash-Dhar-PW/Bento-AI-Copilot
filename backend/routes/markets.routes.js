const express = require('express');
const router = express.Router();
const marketsController = require('../controllers/markets.controller');
const { verifyToken } = require('../middleware/auth.middleware');

// @route   GET /api/markets
// @desc    Get live markets from Bento
// @access  Public
router.get('/', marketsController.getMarkets);

// @route   POST /api/markets/:duelId/estimate
// @desc    Estimate bet return from Bento SDK
// @access  Private
router.post('/:duelId/estimate', verifyToken, marketsController.estimateBet);

// @route   POST /api/markets/:duelId/prediction
// @desc    Create a prediction
// @access  Private
router.post('/:duelId/prediction', verifyToken, (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Prediction endpoint reached successfully',
    data: {
      userAddress: req.user.address,
      duelId: req.params.duelId,
      prediction: req.body.prediction,
      amount: req.body.amount,
      status: 'simulated'
    }
  });
});

module.exports = router;
