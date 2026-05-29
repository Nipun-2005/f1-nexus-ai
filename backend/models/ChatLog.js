const mongoose = require('mongoose');

const chatLogSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true,
  },
  message: {
    type: String,
    required: true,
  },
  aiResponse: {
    type: String,
    required: true,
  },
  category: {
    type: String,
    enum: ['race_strategy', 'stats', 'rules', 'general'],
    default: 'general',
  },
  createdAt: {
    type: Date,
    default: Date.now,
    index: true,
  },
});

module.exports = mongoose.model('ChatLog', chatLogSchema);
