const express = require('express');
const { protect } = require('../middleware/authMiddleware');
const ChatLog = require('../models/ChatLog');
const { createAIClient } = require('../utils/aiClient');

const router = express.Router();
const { client: openai, model, isConfigured } = createAIClient();

// FIA Rules Explainer
router.post('/rules', protect, async (req, res) => {
    try {
        const { category } = req.body;
        let explanation;
        
        if (isConfigured) {
            const completion = await openai.chat.completions.create({
                model,
                messages: [
                    { role: "system", content: "You are an FIA steward explaining F1 rules clearly with examples." },
                    { role: "user", content: `Explain the F1 rules regarding: ${category}` }
                ]
            });
            explanation = completion.choices[0].message.content;
        } else {
            explanation = `Mocked Explanation for ${category}: This rule governs safety and sporting regulations. Example: Ignoring a yellow flag results in a penalty.`;
        }

        res.json({ explanation });
    } catch (error) {
        res.status(500).json({ message: 'Error explaining rule' });
    }
});

// AI Chatbot
router.post('/chat', protect, async (req, res) => {
    try {
        const { message } = req.body;
        let aiResponse;
        
        if (isConfigured) {
            const completion = await openai.chat.completions.create({
                model,
                messages: [
                    { role: "system", content: "You are an F1 expert assistant. Answer questions about F1 strategy, history, stats, and rules concisely." },
                    { role: "user", content: message }
                ]
            });
            aiResponse = completion.choices[0].message.content;
        } else {
            aiResponse = `Mocked AI Response to: "${message}". Please configure OpenAI Key for real responses.`;
        }

        const log = await ChatLog.create({
            userId: req.user._id,
            message,
            aiResponse
        });

        res.json(log);
    } catch (error) {
        res.status(500).json({ message: 'Error processing chat' });
    }
});

module.exports = router;
