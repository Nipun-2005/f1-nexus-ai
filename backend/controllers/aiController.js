const ChatLog = require('../models/ChatLog');
const RuleQuery = require('../models/RuleQuery');
const { chatWithAI, explainFIARule } = require('../services/openaiService');

// Chat with AI assistant
exports.chat = async (req, res) => {
  try {
    const { message, category } = req.body;

    if (!message) {
      return res.status(400).json({ message: 'Message is required' });
    }

    const aiResponse = await chatWithAI(message);

    const chatLog = await ChatLog.create({
      userId: req.user.userId,
      message,
      aiResponse,
      category: category || 'general',
    });

    res.status(201).json({
      message: 'Chat message saved',
      chatLog,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get user's chat history
exports.getChatHistory = async (req, res) => {
  try {
    const history = await ChatLog.find({ userId: req.user.userId })
      .sort({ createdAt: -1 })
      .limit(50);

    res.status(200).json({ history });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Explain FIA rule
exports.explainRule = async (req, res) => {
  try {
    const { category, query } = req.body;

    if (!category || !query) {
      return res
        .status(400)
        .json({ message: 'Category and query are required' });
    }

    const explanation = await explainFIARule(category);

    const ruleQuery = await RuleQuery.create({
      userId: req.user.userId,
      category,
      query,
      aiExplanation: explanation,
    });

    res.status(201).json({
      message: 'Rule explanation generated',
      ruleQuery,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get user's rule queries
exports.getRuleQueries = async (req, res) => {
  try {
    const queries = await RuleQuery.find({ userId: req.user.userId }).sort({
      createdAt: -1,
    });

    res.status(200).json({ queries });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
