const mongoose = require('mongoose');

const AzureAdIntegrationSchema = new mongoose.Schema({
    userId: { type: String, required: true, index: true },
    tenantId: { type: String, required: true },
    clientId: { type: String, required: true },
    clientSecret: { type: String, required: true },
    redirectUri: { type: String, required: true },
    accessToken: { type: String },
    refreshToken: { type: String },
    tokenExpiresAt: { type: Date },
    status: { 
        type: String, 
        enum: ['connected', 'disconnected', 'failed'], 
        default: 'disconnected' 
    },
    lastConnectionAt: { type: Date },
    createdAt: { type: Date, default: Date.now },
    updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('AzureAdIntegration', AzureAdIntegrationSchema); 