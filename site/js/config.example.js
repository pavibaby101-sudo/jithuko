// API Configuration Example
// Copy this file to config.js and add your actual API keys
// DO NOT commit config.js to version control

const API_CONFIG = {
    groq: {
        key: 'YOUR_GROQ_API_KEY',
        endpoint: 'https://api.groq.com/openai/v1/chat/completions',
        model: 'llama-3.3-70b-versatile',
        name: 'Groq'
    },
    gemini: {
        key: 'YOUR_GEMINI_API_KEY',
        endpoint: 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent',
        name: 'Gemini'
    },
    openrouter: {
        key: 'YOUR_OPENROUTER_API_KEY',
        endpoint: 'https://openrouter.ai/api/v1/chat/completions',
        model: 'meta-llama/llama-3.3-70b-instruct:free',
        name: 'OpenRouter'
    },
    nvidia: {
        key: 'YOUR_NVIDIA_API_KEY',
        endpoint: 'https://integrate.api.nvidia.com/v1/chat/completions',
        model: 'nvidia/llama-3.3-nemotron-super-49b-v1',
        name: 'NVIDIA'
    }
};
