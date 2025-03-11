const mongoose = require('mongoose');
const Integration = require('./integration_base');

const awsSesIntegrationSchema = new mongoose.Schema({
    accessKeyId: { type: String, required: true },
    secretAccessKey: { type: String, required: true },
    region: { type: String, required: true },
    accountInfo: {
        accountId: String,
        sendingQuota: {
            max24HourSend: Number,
            maxSendRate: Number,
            sentLast24Hours: Number
        },
        verifiedIdentities: [String],
        settings: Object
    },
    userInfo: {
        accountName: String,
        accountType: String,
        status: String,
        lastUsed: Date
    }
});

module.exports = Integration.discriminator('awsSes', awsSesIntegrationSchema); 