const DriverComparison = require('../models/DriverComparison');
const {
  getDrivers,
  getDriverStats,
  getStandings,
  getTeams,
  getRaceCalendar,
} = require('../services/rapidApiService');
const { generateComparisonInsight } = require('../services/openaiService');

// Get all drivers
exports.getDrivers = async (req, res) => {
  try {
    const drivers = await getDrivers();
    res.status(200).json({ drivers });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get current season standings
exports.getStandings = async (req, res) => {
  try {
    const { season } = req.query;
    const standings = await getStandings(season);
    res.status(200).json({ standings });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Compare two drivers
exports.compareDrivers = async (req, res) => {
  try {
    const { driver1Id, driver2Id } = req.body;

    if (!driver1Id || !driver2Id) {
      return res
        .status(400)
        .json({ message: 'Both driver IDs are required' });
    }

    // Fetch stats for both drivers
    const driver1Data = await getDriverStats(driver1Id);
    const driver2Data = await getDriverStats(driver2Id);

    const statsSnapshot = {
      driver1Stats: {
        wins: driver1Data.wins || 0,
        podiums: driver1Data.podiums || 0,
        polePositions: driver1Data.pole_positions || 0,
        championships: driver1Data.world_championships || 0,
        currentPoints: 0,
      },
      driver2Stats: {
        wins: driver2Data.wins || 0,
        podiums: driver2Data.podiums || 0,
        polePositions: driver2Data.pole_positions || 0,
        championships: driver2Data.world_championships || 0,
        currentPoints: 0,
      },
    };

    const aiInsight = await generateComparisonInsight(
      `${driver1Data.firstname} ${driver1Data.lastname}`,
      `${driver2Data.firstname} ${driver2Data.lastname}`,
      statsSnapshot
    );

    const comparison = await DriverComparison.create({
      userId: req.user.userId,
      driver1: {
        id: driver1Data.id,
        name: `${driver1Data.firstname} ${driver1Data.lastname}`,
        code: driver1Data.code,
      },
      driver2: {
        id: driver2Data.id,
        name: `${driver2Data.firstname} ${driver2Data.lastname}`,
        code: driver2Data.code,
      },
      statsSnapshot,
      aiInsight,
    });

    res.status(201).json({
      message: 'Comparison generated successfully',
      comparison,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get user's saved comparisons
exports.getUserComparisons = async (req, res) => {
  try {
    const comparisons = await DriverComparison.find({
      userId: req.user.userId,
    }).sort({ createdAt: -1 });

    res.status(200).json({ comparisons });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get teams
exports.getTeams = async (req, res) => {
  try {
    const teams = await getTeams();
    res.status(200).json({ teams });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get race calendar
exports.getRaceCalendar = async (req, res) => {
  try {
    const { season } = req.query;
    const calendar = await getRaceCalendar(season);
    res.status(200).json({ calendar });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
