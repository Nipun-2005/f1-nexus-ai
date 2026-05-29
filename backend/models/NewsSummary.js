const mongoose = require('mongoose');

const newsSummarySchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  newsId: {
    type: String,
    required: true,
  },
  originalText: {
    type: String,
    required: true,
  },
  aiSummary: {
    type: String,
    required: true,
  },
  title: {
    type: String,
  },
  source: {
    type: String,
  },
  date: {
    type: Date,
  },
  createdAt: {
    type: Date,
    default: Date.now,
    index: true,
  },
});

module.exports = mongoose.model('NewsSummary', newsSummarySchema);
