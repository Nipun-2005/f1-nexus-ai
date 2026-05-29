const express = require('express');
const axios = require('axios');
const { protect } = require('../middleware/authMiddleware');
const NewsSummary = require('../models/NewsSummary');
const { createAIClient } = require('../utils/aiClient');

const router = express.Router();
const { client: openai, model, isConfigured } = createAIClient();

router.get('/', async (req, res) => {
    try {
        // Fetch from RapidAPI F1 News
        const response = await axios.get('https://api-formula-1.p.rapidapi.com/news', {
            headers: {
                'X-RapidAPI-Key': process.env.RAPIDAPI_KEY,
                'X-RapidAPI-Host': 'api-formula-1.p.rapidapi.com'
            }
        });
        res.json(response.data);
    } catch (error) {
        console.error('RapidAPI Error:', error.message);
        // Fallback mock data for testing
        res.json([
            { id: "1", title: "Hamilton to Ferrari 2025", date: "2024-02-01", source: "Motorsport", body: "Lewis Hamilton makes a shock move to Ferrari for the 2025 season." },
            { id: "2", title: "Verstappen dominates testing", date: "2024-02-23", source: "Sky Sports", body: "Max Verstappen and Red Bull look incredibly strong in pre-season testing." }
        ]);
    }
});

router.post('/summarize', protect, async (req, res) => {
    try {
        const { newsId, originalText } = req.body;
        
        let aiSummary;
        if(isConfigured) {
            const completion = await openai.chat.completions.create({
                model,
                messages: [
                    { role: "system", content: "You are an F1 expert. Summarize the following news article concisely." },
                    { role: "user", content: originalText }
                ]
            });
            aiSummary = completion.choices[0].message.content;
        } else {
            aiSummary = `Mocked AI Summary: The original text mentions "${originalText.substring(0, 30)}...". Please add a valid OpenAI Key.`;
        }

        const summary = await NewsSummary.create({
            userId: req.user._id,
            newsId,
            originalText,
            aiSummary
        });
        
        res.json(summary);
    } catch (error) {
        console.error('OpenAI Error:', error.message);
        res.status(500).json({ message: 'Error summarizing news.' });
    }
});

module.exports = router;
