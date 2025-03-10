/*const mongoose = require('mongoose');
const Integration = require('./integration_base');

const salesforceIntegrationSchema = new mongoose.Schema({
    instanceUrl: { type: String, required: true },
    accessToken: { type: String, required: true },
    refreshToken: { type: String, required: true },
    clientId: { type: String, required: true },
    clientSecret: { type: String, required: true },
    organizationId: { type: String },
    organizationName: { type: String },
    userInfo: {
        id: String,
        username: String,
        email: String
    }
});

module.exports = Integration.discriminator('salesforce', salesforceIntegrationSchema); */