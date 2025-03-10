const mongoose = require('mongoose');
const TelegramIntegrationSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, required: true, unique: true },
    botToken: { type: String, required: true },
    status: { type: String, enum: ['connected', 'disconnected'], default: 'connected' }
});

module.exports = mongoose.model('TelegramIntegration', TelegramIntegrationSchema);