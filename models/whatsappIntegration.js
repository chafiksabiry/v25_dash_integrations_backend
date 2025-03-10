const mongoose = require('mongoose');

const WhatsAppIntegrationSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, required: true, unique: true },
    phoneNumberId: { type: String, required: true },
    businessAccountId: { type: String, required: true },
    phoneNumber: { type: String, required: true },
    accessToken: { type: String, required: true },
    status: { type: String, enum: ['connected', 'disconnected'], default: 'connected' },
    createdAt: { type: Date, default: Date.now },
    updatedAt: { type: Date, default: Date.now }
});

WhatsAppIntegrationSchema.pre('save', function(next) {
    this.updatedAt = Date.now();
    next();
});

module.exports = mongoose.model('WhatsAppIntegration', WhatsAppIntegrationSchema);