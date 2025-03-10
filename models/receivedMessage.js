const mongoose = require('mongoose');

const receivedMessageSchema = new mongoose.Schema({
    _id: { type: mongoose.Schema.Types.ObjectId, auto: true }, // Mongoose automatically generates a unique ID
    userId: { type: String, required: true },
    from: { type: String, required: true },
    text: { type: String, required: true },
    timestamp: { type: Date, default: Date.now }
});

module.exports = mongoose.model('ReceivedMessage', receivedMessageSchema);
