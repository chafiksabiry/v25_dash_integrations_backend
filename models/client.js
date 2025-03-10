const mongoose = require('mongoose');

const clientSchema = new mongoose.Schema({
    phoneNumberId: { type: String, required: true, unique: true },
    status: { type: String, required: true }
});

module.exports = mongoose.model('Client', clientSchema);
