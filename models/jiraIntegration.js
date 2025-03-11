const mongoose = require('mongoose');

const JiraIntegrationSchema = new mongoose.Schema({
    userId: { type: String, required: true, index: true },
    host: { type: String, required: true }, // Jira instance URL (e.g., 'your-domain.atlassian.net')
    email: { type: String, required: true }, // Atlassian account email
    apiToken: { type: String, required: true }, // API token from Atlassian account
    projectKey: { type: String }, // Optional default project key
    status: { 
        type: String, 
        enum: ['connected', 'disconnected', 'failed'], 
        default: 'disconnected' 
    },
    lastConnectionAt: { type: Date },
    createdAt: { type: Date, default: Date.now },
    updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('JiraIntegration', JiraIntegrationSchema); 