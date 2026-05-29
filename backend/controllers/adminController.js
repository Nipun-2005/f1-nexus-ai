const User = require('../models/User');
const NewsSummary = require('../models/NewsSummary');
const DriverComparison = require('../models/DriverComparison');
const ChatLog = require('../models/ChatLog');
const RuleQuery = require('../models/RuleQuery');

// Get system statistics
exports.getStats = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalSummaries = await NewsSummary.countDocuments();
    const totalComparisons = await DriverComparison.countDocuments();
    const totalChats = await ChatLog.countDocuments();
    const totalRuleQueries = await RuleQuery.countDocuments();

    res.status(200).json({
      statistics: {
        totalUsers,
        totalSummaries,
        totalComparisons,
        totalChats,
        totalRuleQueries,
      },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get all users (admin only)
exports.getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select('-password').sort({ createdAt: -1 });

    res.status(200).json({ users });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get all summaries (admin only)
exports.getAllSummaries = async (req, res) => {
  try {
    const summaries = await NewsSummary.find()
      .populate('userId', 'name email')
      .sort({ createdAt: -1 });

    res.status(200).json({ summaries });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get all chat logs (admin only)
exports.getAllChatLogs = async (req, res) => {
  try {
    const chats = await ChatLog.find()
      .populate('userId', 'name email')
      .sort({ createdAt: -1 });

    res.status(200).json({ chats });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete inappropriate summary (admin only)
exports.deleteSummary = async (req, res) => {
  try {
    const { summaryId } = req.params;

    const summary = await NewsSummary.findByIdAndDelete(summaryId);

    if (!summary) {
      return res.status(404).json({ message: 'Summary not found' });
    }

    res.status(200).json({ message: 'Summary deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete inappropriate chat (admin only)
exports.deleteChat = async (req, res) => {
  try {
    const { chatId } = req.params;

    const chat = await ChatLog.findByIdAndDelete(chatId);

    if (!chat) {
      return res.status(404).json({ message: 'Chat not found' });
    }

    res.status(200).json({ message: 'Chat deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get user activity details
exports.getUserActivity = async (req, res) => {
  try {
    const { userId } = req.params;

    const user = await User.findById(userId).select('-password');
    const summaries = await NewsSummary.countDocuments({ userId });
    const comparisons = await DriverComparison.countDocuments({ userId });
    const chatCount = await ChatLog.countDocuments({ userId });
    const ruleQueries = await RuleQuery.countDocuments({ userId });

    res.status(200).json({
      userActivity: {
        user,
        summaries,
        comparisons,
        chats: chatCount,
        ruleQueries,
      },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
