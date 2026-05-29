const express = require('express');
const newsController = require('../controllers/newsController');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

// Get all F1 news
router.get('/', newsController.getNews);

// Summarize news (protected)
router.post('/summarize', authMiddleware, newsController.summarizeNews);

// Get user's summaries (protected)
router.get('/summaries', authMiddleware, newsController.getUserSummaries);

// Delete summary (protected)
router.delete('/summaries/:summaryId', authMiddleware, newsController.deleteSummary);

module.exports = router;
