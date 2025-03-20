const mongoose = require('mongoose');
const Integration = require('./integration_base');

const sendgridIntegrationSchema = new mongoose.Schema({
    apiKey: { type: String, required: true },
    accountInfo: {
        accountId: String,
        planType: String,
        monthlyQuota: Number,
        monthlyUsage: Number,
        verifiedSenders: [String],
        settings: Object
    },
    userInfo: {
        accountName: String,
        email: String,
        firstName: String,
        lastName: String,
        role: String,
        status: String
    }
});

module.exports = Integration.discriminator('sendgrid', sendgridIntegrationSchema); 