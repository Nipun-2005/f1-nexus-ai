const axios = require('axios');

const openaiClient = axios.create({
  baseURL: 'https://api.openai.com/v1',
  headers: {
    Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
    'Content-Type': 'application/json',
  },
});

// Generate news summary
const generateNewsSummary = async (newsText) => {
  try {
    const response = await openaiClient.post('/chat/completions', {
      model: 'gpt-3.5-turbo',
      messages: [
        {
          role: 'system',
          content:
            'You are a Formula 1 expert. Summarize F1 news concisely in 2-3 sentences.',
        },
        {
          role: 'user',
          content: `Summarize this F1 news: ${newsText}`,
        },
      ],
      temperature: 0.7,
      max_tokens: 150,
    });

    return response.data.choices[0].message.content;
  } catch (error) {
    console.error('Error generating summary:', error.message);
    throw new Error('Failed to generate summary');
  }
};

// Generate driver comparison insights
const generateComparisonInsight = async (driver1, driver2, stats) => {
  try {
    const prompt = `
Compare these two F1 drivers based on their statistics:
Driver 1 (${driver1}): Wins: ${stats.driver1Stats.wins}, Podiums: ${stats.driver1Stats.podiums}, Championships: ${stats.driver1Stats.championships}
Driver 2 (${driver2}): Wins: ${stats.driver2Stats.wins}, Podiums: ${stats.driver2Stats.podiums}, Championships: ${stats.driver2Stats.championships}

Provide a balanced, analytical comparison in 3-4 sentences highlighting their strengths and achievements.
    `;

    const response = await openaiClient.post('/chat/completions', {
      model: 'gpt-3.5-turbo',
      messages: [
        {
          role: 'system',
          content:
            'You are an expert F1 analyst. Provide insightful driver comparisons.',
        },
        {
          role: 'user',
          content: prompt,
        },
      ],
      temperature: 0.7,
      max_tokens: 200,
    });

    return response.data.choices[0].message.content;
  } catch (error) {
    console.error('Error generating comparison:', error.message);
    throw new Error('Failed to generate comparison insight');
  }
};

// Explain FIA rules
const explainFIARule = async (ruleCategory) => {
  try {
    const categoryPrompts = {
      Safety:
        'Explain key F1 safety regulations and give a real example of how they protect drivers.',
      Penalties:
        'Explain common F1 penalties and when they are applied with examples.',
      Flags: 'Explain the different flags used in F1 and what they mean.',
      Pit_Rules: 'Explain F1 pit stop regulations and rules.',
      DRS: 'Explain the DRS (Drag Reduction System) rules and when it can be used.',
      Other: 'Explain general F1 racing regulations.',
    };

    const prompt = categoryPrompts[ruleCategory] || categoryPrompts.Other;

    const response = await openaiClient.post('/chat/completions', {
      model: 'gpt-3.5-turbo',
      messages: [
        {
          role: 'system',
          content:
            'You are an F1 rules expert. Explain rules clearly with practical examples.',
        },
        {
          role: 'user',
          content: prompt,
        },
      ],
      temperature: 0.7,
      max_tokens: 300,
    });

    return response.data.choices[0].message.content;
  } catch (error) {
    console.error('Error explaining rule:', error.message);
    throw new Error('Failed to explain rule');
  }
};

// Chat with AI assistant
const chatWithAI = async (userMessage) => {
  try {
    const response = await openaiClient.post('/chat/completions', {
      model: 'gpt-3.5-turbo',
      messages: [
        {
          role: 'system',
          content:
            'You are a knowledgeable F1 assistant. Answer questions about racing, drivers, history, rules, and strategies.',
        },
        {
          role: 'user',
          content: userMessage,
        },
      ],
      temperature: 0.7,
      max_tokens: 500,
    });

    return response.data.choices[0].message.content;
  } catch (error) {
    console.error('Error in chat:', error.message);
    throw new Error('Failed to get AI response');
  }
};

module.exports = {
  generateNewsSummary,
  generateComparisonInsight,
  explainFIARule,
  chatWithAI,
};
