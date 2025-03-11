const mongoose = require('mongoose');

const GoogleAnalyticsIntegrationSchema = new mongoose.Schema({
    userId: { type: String, required: true, index: true },
    clientId: { type: String, required: true },
    clientSecret: { type: String, required: true },
    refreshToken: { type: String },
    accessToken: { type: String },
    tokenExpiresAt: { type: Date },
    viewId: { type: String }, // For GA4, this would be propertyId
    measurementId: { type: String }, // For GA4
    apiSecret: { type: String }, // For GA4
    status: { 
        type: String, 
        enum: ['connected', 'disconnected', 'failed'], 
        default: 'disconnected' 
    },
    isGA4: { type: Boolean, default: false }, // Flag to indicate if using GA4
    lastConnectionAt: { type: Date },
    createdAt: { type: Date, default: Date.now },
    updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('GoogleAnalyticsIntegration', GoogleAnalyticsIntegrationSchema); 