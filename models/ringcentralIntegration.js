const mongoose = require('mongoose');
const Integration = require('./integration_base');

const ringcentralIntegrationSchema = new mongoose.Schema({
    clientId: { type: String, required: true },
    clientSecret: { type: String, required: true },
    serverUrl: { type: String, required: true }, // Sandbox or Production
    accessToken: { type: String, required: true },
    refreshToken: { type: String, required: true },
    accountInfo: {
        accountId: String,
        mainNumber: String,
        companyName: String,
        status: String,
        serviceInfo: Object
    },
    userInfo: {
        id: String,
        email: String,
        name: String,
        extensionNumber: String,
        extensionType: String,
        permissions: [String]
    }
});

module.exports = Integration.discriminator('ringcentral', ringcentralIntegrationSchema); 