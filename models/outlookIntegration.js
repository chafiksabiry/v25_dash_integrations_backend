const mongoose = require('mongoose');
const Integration = require('./integration_base');

const outlookIntegrationSchema = new mongoose.Schema({
    clientId: { type: String, required: true },
    clientSecret: { type: String, required: true },
    tenantId: { type: String, required: true },
    accessToken: { type: String, required: true },
    refreshToken: { type: String, required: true },
    accountInfo: {
        tenantName: String,
        subscriptionId: String,
        licenseType: String,
        region: String,
        settings: Object
    },
    userInfo: {
        id: String,
        email: String,
        displayName: String,
        userPrincipalName: String,
        jobTitle: String,
        department: String,
        roles: [String]
    }
});

module.exports = Integration.discriminator('outlook', outlookIntegrationSchema); 