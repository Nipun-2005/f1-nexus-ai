const express = require('express');
const axios = require('axios');
const { protect } = require('../middleware/authMiddleware');
const DriverComparison = require('../models/DriverComparison');
const { createAIClient } = require('../utils/aiClient');

const router = express.Router();
const { client: openai, model, isConfigured } = createAIClient();

router.get('/', async (req, res) => {
    try {
        // Mocking driver list fetching
        res.json([
            { id: "verstappen", name: "Max Verstappen", team: "Red Bull Racing" },
            { id: "hamilton", name: "Lewis Hamilton", team: "Mercedes" },
            { id: "leclerc", name: "Charles Leclerc", team: "Ferrari" },
            { id: "norris", name: "Lando Norris", team: "McLaren" }
        ]);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching drivers' });
    }
});

router.post('/compare', protect, async (req, res) => {
    try {
        const { driver1, driver2 } = req.body;
        
        // Mock RapidAPI stats fetch
        const statsSnapshot = {
            [driver1]: { wins: Math.floor(Math.random() * 100), podiums: Math.floor(Math.random() * 200), polePositions: Math.floor(Math.random() * 100), championships: Math.floor(Math.random() * 7), points: Math.floor(Math.random() * 3000) },
            [driver2]: { wins: Math.floor(Math.random() * 100), podiums: Math.floor(Math.random() * 200), polePositions: Math.floor(Math.random() * 100), championships: Math.floor(Math.random() * 7), points: Math.floor(Math.random() * 3000) }
        };

        let aiInsight;
        if(isConfigured) {
            const completion = await openai.chat.completions.create({
                model,
                messages: [
                    { role: "system", content: "You are an F1 expert analyst. Provide an analytical comparison between two drivers based on stats." },
                    { role: "user", content: `Compare ${driver1} and ${driver2} using these stats: ${JSON.stringify(statsSnapshot)}` }
                ]
            });
            aiInsight = completion.choices[0].message.content;
        } else {
            aiInsight = `Mocked AI Insight: Both ${driver1} and ${driver2} have impressive careers, but differ in key statistical areas.`;
        }

        const comparison = await DriverComparison.create({
            userId: req.user._id,
            driver1,
            driver2,
            statsSnapshot,
            aiInsight
        });

        res.json(comparison);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error comparing drivers' });
    }
});

module.exports = router;
