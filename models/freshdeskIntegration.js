/*const mongoose = require('mongoose');
const Integration = require('./integration_base');

const freshdeskIntegrationSchema = new mongoose.Schema({
    apiKey: { type: String, required: true },
    domain: { type: String, required: true }, // e.g., 'company.freshdesk.com'
    accountInfo: {
        accountId: String,
        accountName: String,
        planType: String,
        timezone: String
    },
    userInfo: {
        id: String,
        email: String,
        name: String,
        role: String
    }
});

module.exports = Integration.discriminator('freshdesk', freshdeskIntegrationSchema); */