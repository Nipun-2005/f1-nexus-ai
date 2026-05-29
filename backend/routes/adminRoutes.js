const express = require('express');
const adminController = require('../controllers/adminController');
const authMiddleware = require('../middleware/authMiddleware');
const roleMiddleware = require('../middleware/roleMiddleware');

const router = express.Router();

// Protected routes (admin only)
router.use(authMiddleware, roleMiddleware(['admin']));

// Statistics
router.get('/stats', adminController.getStats);

// User management
router.get('/users', adminController.getAllUsers);
router.get('/users/:userId/activity', adminController.getUserActivity);

// Content management
router.get('/summaries', adminController.getAllSummaries);
router.delete('/summaries/:summaryId', adminController.deleteSummary);

router.get('/chats', adminController.getAllChatLogs);
router.delete('/chats/:chatId', adminController.deleteChat);

module.exports = router;
