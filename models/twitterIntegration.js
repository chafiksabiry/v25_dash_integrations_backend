const mongoose = require('mongoose');

const twitterIntegrationSchema = new mongoose.Schema({
    userId: {
        type: String,
        required: true,
        unique: true
    },
    accessToken: {
        type: String,
        required: true
    },
    accessTokenSecret: {
        type: String,
        required: true
    },
    apiKey: {
        type: String,
        required: true
    },
    apiKeySecret: {
        type: String,
        required: true
    },
    bearerToken: {
        type: String
    },
    status: {
        type: String,
        enum: ['pending', 'active', 'error', 'disconnected'],
        default: 'pending'
    },
    twitterUserId: {
        type: String
    },
    screenName: {
        type: String
    },
    lastSync: {
        type: Date
    },
    error: {
        type: String
    }
}, { timestamps: true });

module.exports = mongoose.model('TwitterIntegration', twitterIntegrationSchema); 