/*const mongoose = require('mongoose');
const Integration = require('./integration_base');

const hubspotIntegrationSchema = new mongoose.Schema({
    accessToken: { type: String, required: true },
    refreshToken: { type: String, required: true },
    clientId: { type: String, required: true },
    clientSecret: { type: String, required: true },
    portalId: { type: String },
    accountInfo: {
        portalName: String,
        domain: String,
        currency: String,
        timeZone: String
    },
    userInfo: {
        id: String,
        email: String,
        fullName: String
    }
});

module.exports = Integration.discriminator('hubspot', hubspotIntegrationSchema); */