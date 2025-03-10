const mongoose = require('mongoose');

const baseIntegrationSchema = new mongoose.Schema({
  userId: { type: String, required: true, index: true },
  status: {
    type: String,
    enum: ['connected', 'disconnected', 'failed'],
    default: 'disconnected'
  },
  lastConnectionAt: { type: Date },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
}, { discriminatorKey: 'provider' });

module.exports = mongoose.model('Integration', baseIntegrationSchema);
