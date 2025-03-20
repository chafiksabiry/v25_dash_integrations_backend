const mongoose = require('mongoose');

const IntercomIntegrationSchema = new mongoose.Schema({
    userId: { type: String, required: true, index: true },
    accessToken: { type: String, required: true },
    appId: { type: String },
    workspaceId: { type: String },
    status: { 
        type: String, 
        enum: ['connected', 'disconnected', 'failed'], 
        default: 'disconnected' 
    },
    lastConnectionAt: { type: Date },
    createdAt: { type: Date, default: Date.now },
    updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('IntercomIntegration', IntercomIntegrationSchema); 