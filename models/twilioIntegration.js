const mongoose = require('mongoose');

const TwilioSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
    accountSid: { type: String, required: true },
    authToken: { type: String, required: true },
    phoneNumber: { type: String, required: true },
    status: { type: String, default: "connected" }
}, { timestamps: true });

module.exports = mongoose.model('TwilioIntegration', TwilioSchema);
