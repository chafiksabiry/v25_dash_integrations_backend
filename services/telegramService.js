const axios = require('axios');
const mongoose = require('mongoose');

const TelegramIntegration = require('../models/telegramIntegration');
async function sendTelegramMessage(chatId, text, botToken) {
    try {
        const response = await axios.post(
            `${TELEGRAM_API_URL}/bot${botToken}/sendMessage`,
            {
                chat_id: chatId,
                text
            }
        );

        return response.data;
    } catch (error) {
        console.error('Error sending Telegram message:', error.response?.data || error.message);
        throw new Error('Failed to send Telegram message');
    }
}

module.exports = { sendTelegramMessage };