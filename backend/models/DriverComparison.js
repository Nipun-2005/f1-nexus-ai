const mongoose = require('mongoose');

const driverComparisonSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  driver1: {
    id: String,
    name: String,
    code: String,
  },
  driver2: {
    id: String,
    name: String,
    code: String,
  },
  statsSnapshot: {
    driver1Stats: {
      wins: Number,
      podiums: Number,
      polePositions: Number,
      championships: Number,
      currentPoints: Number,
    },
    driver2Stats: {
      wins: Number,
      podiums: Number,
      polePositions: Number,
      championships: Number,
      currentPoints: Number,
    },
  },
  aiInsight: {
    type: String,
  },
  createdAt: {
    type: Date,
    default: Date.now,
    index: true,
  },
});

module.exports = mongoose.model('DriverComparison', driverComparisonSchema);
