const mongoose = require('mongoose');
const Integration = require('./integration_base');

const zoomIntegrationSchema = new mongoose.Schema({
    clientId: { type: String, required: true },
    clientSecret: { type: String, required: true },
    accountId: { type: String, required: true },
    accessToken: { type: String, required: true },
    refreshToken: { type: String, required: true },
    accountInfo: {
        accountName: String,
        accountType: String,
        planType: String,
        hostCount: Number,
        created: Date,
        settings: Object
    },
    userInfo: {
        id: String,
        email: String,
        firstName: String,
        lastName: String,
        role: String,
        personalMeetingId: String,
        timezone: String,
        language: String,
        status: String
    }
});

module.exports = Integration.discriminator('zoom', zoomIntegrationSchema); 