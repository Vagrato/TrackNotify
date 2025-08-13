const axios = require("axios");
const env = require("../config/env");
const logger = require("./logger");

/**
 * Send an email using PHPMailer fallback API
 * @param {string} recipientEmail - Email address of the recipient
 * @param {string} subject - Email subject
 * @param {string} body - Email body (HTML/text)
 * @returns {Promise<boolean>} - true if sent successfully, false otherwise
 */
async function sendPhpMailerFallback(recipientEmail, subject, body) {
    try {
        if (!recipientEmail) {
            logger.warn("[PHPMailerFallback] No recipient email provided");
            return false;
        }
        if (!subject) {
            logger.warn("[PHPMailerFallback] No subject provided");
            return false;
        }
        if (!body) {
            logger.warn("[PHPMailerFallback] No email body provided");
            return false;
        }

        const phpMailerApiUrl = env.phpmailer.apiUrl;
        if (!phpMailerApiUrl) {
            logger.error("[PHPMailerFallback] Missing PHPMailer API URL in env config");
            return false;
        }

        // Send request to PHP backend
        const response = await axios.post(phpMailerApiUrl, {
            to: recipientEmail,
            subject: subject,
            body: body
        });

        if (response.data && response.data.success) {
            logger.info(`[PHPMailerFallback] Email sent to ${recipientEmail}`);
            return true;
        } else {
            logger.warn(`[PHPMailerFallback] Email sending failed: ${JSON.stringify(response.data)}`);
            return false;
        }
    } catch (err) {
        logger.error(`[PHPMailerFallback] Error sending email: ${err.message}`);
        return false;
    }
}

module.exports = sendPhpMailerFallback;
