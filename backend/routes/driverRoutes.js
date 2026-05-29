const express = require('express');
const driverController = require('../controllers/driverController');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

// Get all drivers
router.get('/list', driverController.getDrivers);

// Get standings
router.get('/standings', driverController.getStandings);

// Compare drivers (protected)
router.post('/compare', authMiddleware, driverController.compareDrivers);

// Get user's comparisons (protected)
router.get('/comparisons', authMiddleware, driverController.getUserComparisons);

// Get teams
router.get('/teams', driverController.getTeams);

// Get race calendar
router.get('/calendar', driverController.getRaceCalendar);

module.exports = router;
