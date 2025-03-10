const mongoose = require("mongoose");

const GmailIntegrationSchema = new mongoose.Schema({
    userId: { type: String, required: true },
    clientId: { type: String, required: true },
    clientSecret: { type: String, required: true },
    refreshToken: { type: String }, // OAuth2 token for reconnecting
    status: { type: String, enum: ["connected", "disconnected"], default: "connected" },
    createdAt: { type: Date, default: Date.now },
    updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("GmailIntegration", GmailIntegrationSchema);
