const express = require('express');
const aiController = require('../controllers/aiController');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

// Chat endpoint (protected)
router.post('/chat', authMiddleware, aiController.chat);

// Get chat history (protected)
router.get('/chat/history', authMiddleware, aiController.getChatHistory);

// Explain rule (protected)
router.post('/rule/explain', authMiddleware, aiController.explainRule);

// Get rule queries (protected)
router.get('/rule/queries', authMiddleware, aiController.getRuleQueries);

module.exports = router;
