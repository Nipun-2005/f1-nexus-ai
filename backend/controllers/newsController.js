const NewsSummary = require('../models/NewsSummary');
const { generateNewsSummary } = require('../services/openaiService');
const { getF1News } = require('../services/rapidApiService');

// Get all F1 news
exports.getNews = async (req, res) => {
  try {
    const news = await getF1News();
    res.status(200).json({ news });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Summarize news article using AI
exports.summarizeNews = async (req, res) => {
  try {
    const { newsId, originalText, title, source, date } = req.body;

    if (!newsId || !originalText) {
      return res
        .status(400)
        .json({ message: 'News ID and original text are required' });
    }

    const aiSummary = await generateNewsSummary(originalText);

    const newsSummary = await NewsSummary.create({
      userId: req.user.userId,
      newsId,
      originalText,
      aiSummary,
      title,
      source,
      date,
    });

    res.status(201).json({
      message: 'Summary generated successfully',
      summary: newsSummary,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get user's saved summaries
exports.getUserSummaries = async (req, res) => {
  try {
    const summaries = await NewsSummary.find({
      userId: req.user.userId,
    }).sort({ createdAt: -1 });

    res.status(200).json({ summaries });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete a summary
exports.deleteSummary = async (req, res) => {
  try {
    const { summaryId } = req.params;

    const summary = await NewsSummary.findById(summaryId);

    if (!summary) {
      return res.status(404).json({ message: 'Summary not found' });
    }

    if (summary.userId.toString() !== req.user.userId) {
      return res
        .status(403)
        .json({ message: 'Not authorized to delete this summary' });
    }

    await NewsSummary.deleteOne({ _id: summaryId });

    res.status(200).json({ message: 'Summary deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
