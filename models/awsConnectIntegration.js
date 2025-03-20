const mongoose = require('mongoose');

const AwsConnectIntegrationSchema = new mongoose.Schema({
    userId: { type: String, required: true, index: true },
    accessKeyId: { type: String, required: true },
    secretAccessKey: { type: String, required: true },
    region: { type: String, required: true },
    instanceId: { type: String, required: true },
    status: { 
        type: String, 
        enum: ['connected', 'disconnected', 'failed'], 
        default: 'disconnected' 
    },
    lastConnectionAt: { type: Date },
    createdAt: { type: Date, default: Date.now },
    updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('AwsConnectIntegration', AwsConnectIntegrationSchema); 