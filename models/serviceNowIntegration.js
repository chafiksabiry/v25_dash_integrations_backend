/*const mongoose = require('mongoose');
const Integration = require('./integration_base');

const serviceNowIntegrationSchema = new mongoose.Schema({
    instanceUrl: { type: String, required: true },
    username: { type: String, required: true },
    password: { type: String, required: true },
    clientId: { type: String, required: true },
    clientSecret: { type: String, required: true },
    accountInfo: {
        instanceName: String,
        instanceVersion: String,
        datacenter: String,
        timezone: String
    },
    userInfo: {
        id: String,
        username: String,
        email: String,
        roles: [String],
        department: String
    }
});

module.exports = Integration.discriminator('servicenow', serviceNowIntegrationSchema); */