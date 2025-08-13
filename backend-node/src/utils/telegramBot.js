const axios = require("axios");
const env = require("../config/env");
const logger = require("./logger");

/**
 * Send a Telegram message
 * @param {string} chatId - The recipient's Telegram chat ID
 * @param {string} message - The message to send
 * @returns {Promise<boolean>} - true if sent successfully, false otherwise
 */
async function sendTelegramMessage(chatId, message) {
    try {
        if (!chatId) {
            logger.warn("[TelegramBot] No chatId provided");
            return false;
        }
        if (!message) {
            logger.warn("[TelegramBot] No message provided");
            return false;
        }

        const botToken = env.telegram.botToken;
        if (!botToken) {
            logger.error("[TelegramBot] Missing Telegram bot token in env config");
            return false;
        }

        const url = `https://api.telegram.org/bot${botToken}/sendMessage`;

        const response = await axios.post(url, {
            chat_id: chatId,
            text: message,
            parse_mode: "HTML"
        });

        if (response.data.ok) {
            logger.info(`[TelegramBot] Message sent to chatId ${chatId}`);
            return true;
        } else {
            logger.warn(`[TelegramBot] Failed to send message: ${JSON.stringify(response.data)}`);
            return false;
        }
    } catch (err) {
        logger.error(`[TelegramBot] Error sending message: ${err.message}`);
        return false;
    }
}

module.exports = sendTelegramMessage;
