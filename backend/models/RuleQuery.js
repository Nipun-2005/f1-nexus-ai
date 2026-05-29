const mongoose = require('mongoose');

const ruleQuerySchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true,
  },
  category: {
    type: String,
    enum: ['Safety', 'Penalties', 'Flags', 'Pit_Rules', 'DRS', 'Other'],
    required: true,
  },
  query: {
    type: String,
    required: true,
  },
  aiExplanation: {
    type: String,
    required: true,
  },
  example: {
    type: String,
  },
  createdAt: {
    type: Date,
    default: Date.now,
    index: true,
  },
});

module.exports = mongoose.model('RuleQuery', ruleQuerySchema);
