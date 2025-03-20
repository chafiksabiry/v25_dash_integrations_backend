const mongoose = require('mongoose');

const LiveChatIntegrationSchema = new mongoose.Schema({
    userId: { type: String, required: true, index: true },
    clientId: { type: String, required: true },
    clientSecret: { type: String, required: true },
    accessToken: { type: String },
    refreshToken: { type: String },
    tokenExpiresAt: { type: Date },
    accountId: { type: String },
    status: { 
        type: String, 
        enum: ['connected', 'disconnected', 'failed'], 
        default: 'disconnected' 
    },
    lastConnectionAt: { type: Date },
    createdAt: { type: Date, default: Date.now },
    updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('LiveChatIntegration', LiveChatIntegrationSchema); 