/*const mongoose = require('mongoose');
const Integration = require('./integration_base');

const zendeskIntegrationSchema = new mongoose.Schema({
    subdomain: { type: String, required: true },
    email: { type: String, required: true },
    apiToken: { type: String, required: true },
    accountInfo: {
        accountId: String,
        accountName: String,
        planType: String,
        timezone: String,
        locale: String
    },
    userInfo: {
        id: String,
        email: String,
        name: String,
        role: String,
        locale: String
    }
});

module.exports = Integration.discriminator('zendesk', zendeskIntegrationSchema); */