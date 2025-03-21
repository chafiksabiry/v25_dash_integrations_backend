const mongoose = require('mongoose');
//add the apikey sid and the apikey secret and the twimpl app sid
const TwilioSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
    accountSid: { type: String, required: true },
    authToken: { type: String, required: true },
    phoneNumber: { type: String, required: true },
    status: { type: String, default: "connected" },
    apiKeySid: { type: String, required: true },
    apiKeySecret: { type: String, required: true },
    twimlAppSid: { type: String, required: true },
}, { timestamps: true });

module.exports = mongoose.model('TwilioIntegration', TwilioSchema);
