require('dotenv').config();

const config = {
    cognitiveTrainingApiUrl: process.env.COGNITIVE_TRAINING_API_URL || 'http://localhost:3001'
};

module.exports = config;
