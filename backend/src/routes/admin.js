const express = require('express');
const { protect } = require('../middleware/authMiddleware');
const { adminOnly } = require('../middleware/roleMiddleware');
const NewsSummary = require('../models/NewsSummary');
const ChatLog = require('../models/ChatLog');
const DriverComparison = require('../models/DriverComparison');

const router = express.Router();

// Get all AI activity (requires Admin role)
router.get('/logs', protect, adminOnly, async (req, res) => {
    try {
        const summaries = await NewsSummary.find().populate('userId', 'name email').sort({ createdAt: -1 }).limit(50);
        const chats = await ChatLog.find().populate('userId', 'name email').sort({ createdAt: -1 }).limit(50);
        const comparisons = await DriverComparison.find().populate('userId', 'name email').sort({ createdAt: -1 }).limit(50);

        res.json({ summaries, chats, comparisons });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error fetching admin logs' });
    }
});

// Delete inappropriate content
router.delete('/logs/chat/:id', protect, adminOnly, async (req, res) => {
    try {
        await ChatLog.findByIdAndDelete(req.params.id);
        res.json({ message: 'Chat log deleted' });
    } catch (error) {
        res.status(500).json({ message: 'Error deleting log' });
    }
});

module.exports = router;
