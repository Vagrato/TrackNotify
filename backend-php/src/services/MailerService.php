<?php
namespace App\Services;

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception as MailException;

class MailerService
{
    private array $config;
    private LoggerService $logger;

    public function __construct(array $config, LoggerService $logger)
    {
        $this->config = $config;
        $this->logger = $logger;
    }

    /**
     * Send an email
     *
     * @param string $to Recipient email address
     * @param string $subject Email subject
     * @param string $body HTML email content
     * @param string|null $altBody Optional plain-text alternative
     * @return bool True on success, false on failure
     */
    public function sendMail(string $to, string $subject, string $body, ?string $altBody = null): bool
    {
        $mail = new PHPMailer(true);

        try {
            // SMTP Configuration
            $mail->isSMTP();
            $mail->Host       = $this->config['host'] ?? '';
            $mail->SMTPAuth   = true;
            $mail->Username   = $this->config['username'] ?? '';
            $mail->Password   = $this->config['password'] ?? '';
            $mail->SMTPSecure = $this->config['encryption'] ?? '';
            $mail->Port       = $this->config['port'] ?? 587;

            // From
            $mail->setFrom(
                $this->config['from_email'] ?? 'no-reply@example.com',
                $this->config['from_name'] ?? 'TRACKnNOTIFY'
            );

            // Recipient
            $mail->addAddress($to);

            // Email Content
            $mail->isHTML(true);
            $mail->Subject = $subject;
            $mail->Body    = $body;
            $mail->AltBody = $altBody ?? strip_tags($body);

            $mail->send();

            $this->logger->info("Email successfully sent to {$to}");
            return true;

        } catch (MailException $e) {
            $this->logger->error("PHPMailer error: " . $e->getMessage());
            return false;
        } catch (\Throwable $e) {
            $this->logger->error("Unexpected mail error: " . $e->getMessage());
            return false;
        }
    }
}
