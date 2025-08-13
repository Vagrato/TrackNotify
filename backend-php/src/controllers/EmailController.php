<?php
namespace App\Controllers;

use App\Services\MailerService;
use App\Services\LoggerService;
use Psr\Http\Message\ResponseInterface as Response;
use Psr\Http\Message\ServerRequestInterface as Request;

class EmailController
{
    private MailerService $mailer;
    private ?LoggerService $logger;

    public function __construct(MailerService $mailer, ?LoggerService $logger = null)
    {
        $this->mailer = $mailer;
        $this->logger = $logger;
    }

    /**
     * Handle sending email via POST request
     */
    public function sendEmail(Request $request, Response $response): Response
    {
        $data = $request->getParsedBody();

        $to      = trim($data['to'] ?? '');
        $subject = trim($data['subject'] ?? '');
        $body    = trim($data['body'] ?? '');
        $altBody = trim($data['altBody'] ?? '');

        // Validate required fields
        if (empty($to) || empty($subject) || empty($body)) {
            return jsonResponse($response, [
                'status'  => 'error',
                'message' => 'Missing required fields: to, subject, or body'
            ], 400);
        }

        // Send the email
        $sent = $this->mailer->sendMail($to, $subject, $body, $altBody ?: null);

        if ($sent) {
            $this->logger?->info("EmailController: Email sent to {$to}");
            return jsonResponse($response, [
                'status'  => 'success',
                'message' => 'Email sent successfully'
            ], 200);
        } else {
            $this->logger?->error("EmailController: Failed to send email to {$to}");
            return jsonResponse($response, [
                'status'  => 'error',
                'message' => 'Failed to send email'
            ], 500);
        }
    }
}
