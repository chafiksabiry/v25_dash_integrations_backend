const mongoose = require('mongoose');

const OvhIntegrationSchema = new mongoose.Schema({
    userId: { type: String, required: true, index: true },
    applicationKey: { type: String, required: true },
    applicationSecret: { type: String, required: true },
    consumerKey: { type: String, required: true },
    endpoint: { 
        type: String, 
        required: true,
        enum: ['ovh-eu', 'ovh-ca', 'ovh-us', 'soyoustart-eu', 'soyoustart-ca', 'kimsufi-eu', 'kimsufi-ca'],
        default: 'ovh-eu'
    },
    status: { 
        type: String, 
        enum: ['connected', 'disconnected', 'failed'], 
        default: 'disconnected' 
    },
    lastConnectionAt: { type: Date },
    createdAt: { type: Date, default: Date.now },
    updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('OvhIntegration', OvhIntegrationSchema); 