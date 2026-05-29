const OpenAI = require('openai');

const GROQ_BASE_URL = 'https://api.groq.com/openai/v1';
const OPENAI_BASE_URL = 'https://api.openai.com/v1';

const getAIConfig = () => {
    const groqApiKey = process.env.GROQ_API_KEY;
    const openaiApiKey = process.env.OPENAI_API_KEY;
    const apiKey = groqApiKey || openaiApiKey;
    const isGroq = Boolean(groqApiKey) || (openaiApiKey || '').startsWith('gsk_');

    return {
        apiKey,
        baseURL: isGroq ? GROQ_BASE_URL : OPENAI_BASE_URL,
        model: process.env.AI_MODEL || (isGroq ? 'llama-3.3-70b-versatile' : 'gpt-3.5-turbo'),
        isConfigured: Boolean(apiKey) && apiKey !== 'your_openai_key_here',
    };
};

const createAIClient = () => {
    const config = getAIConfig();

    return {
        client: new OpenAI({
            apiKey: config.apiKey || 'missing-api-key',
            baseURL: config.baseURL,
        }),
        model: config.model,
        isConfigured: config.isConfigured,
    };
};

module.exports = {
    createAIClient,
    getAIConfig,
};
