/*const mongoose = require('mongoose');
const Integration = require('./integration_base');

const slackIntegrationSchema = new mongoose.Schema({
    workspaceId: { type: String, required: true },
    botToken: { type: String, required: true },
    appId: { type: String, required: true },
    signingSecret: { type: String, required: true },
    channelId: { type: String },
    teamName: { type: String },
    botUserId: { type: String }
});

module.exports = Integration.discriminator('slack', slackIntegrationSchema); */