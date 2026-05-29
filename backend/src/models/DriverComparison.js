const mongoose = require('mongoose');

const driverComparisonSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    driver1: { type: String, required: true },
    driver2: { type: String, required: true },
    statsSnapshot: { type: Object, required: true }, // Store combined stats
    aiInsight: { type: String, required: true },
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('DriverComparison', driverComparisonSchema);
