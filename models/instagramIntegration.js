const mongoose = require('mongoose');

const instagramIntegrationSchema = new mongoose.Schema({
    userId: {
        type: String,
        required: true,
        unique: true
    },
    accessToken: {
        type: String,
        required: true
    },
    igUserId: {
        type: String,
        required: true
    },
    username: {
        type: String
    },
    status: {
        type: String,
        enum: ['pending', 'active', 'error', 'disconnected'],
        default: 'pending'
    },
    businessAccountId: {
        type: String
    },
    connectedFacebookPageId: {
        type: String
    },
    scope: {
        type: [String],
        default: []
    },
    lastSync: {
        type: Date
    },
    error: {
        type: String
    }
}, { timestamps: true });

module.exports = mongoose.model('InstagramIntegration', instagramIntegrationSchema); 