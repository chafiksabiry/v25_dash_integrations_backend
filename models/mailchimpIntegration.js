const mongoose = require('mongoose');
const Integration = require('./integration_base');

const mailchimpIntegrationSchema = new mongoose.Schema({
    apiKey: { type: String, required: true },
    serverPrefix: { type: String, required: true },
    accountInfo: {
        accountId: String,
        planType: String,
        monthlyQuota: Number,
        monthlyUsage: Number,
        lists: [{
            id: String,
            name: String,
            memberCount: Number,
            dateCreated: Date
        }],
        settings: Object
    },
    userInfo: {
        accountName: String,
        email: String,
        role: String,
        status: String,
        lastLogin: Date
    }
});

module.exports = Integration.discriminator('mailchimp', mailchimpIntegrationSchema); 