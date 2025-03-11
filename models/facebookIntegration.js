const mongoose = require('mongoose');

const facebookIntegrationSchema = new mongoose.Schema({
    userId: {
        type: String,
        required: true,
        unique: true
    },
    accessToken: {
        type: String,
        required: true
    },
    pageAccessToken: {
        type: String
    },
    pageId: {
        type: String
    },
    status: {
        type: String,
        enum: ['pending', 'active', 'error', 'disconnected'],
        default: 'pending'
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

module.exports = mongoose.model('FacebookIntegration', facebookIntegrationSchema); 