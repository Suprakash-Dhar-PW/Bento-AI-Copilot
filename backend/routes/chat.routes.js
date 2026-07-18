const express = require('express');
const router = express.Router();
const chatController = require('../controllers/chat.controller');

// @route   POST /api/chat
// @desc    Chat with AI about the prediction markets
// @access  Public
router.post('/', chatController.handleChat);

module.exports = router;
