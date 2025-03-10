const mongoose = require('mongoose');

const SentMessageSchema = new mongoose.Schema({
    userId: { type: String, required: true },
    text: { type: String, required: true },
    timestamp: { type: Date, default: Date.now },
    to: { type: String, required: true }
});

const SentMessageModel = mongoose.model('SentMessage', SentMessageSchema);
module.exports = SentMessageModel;
