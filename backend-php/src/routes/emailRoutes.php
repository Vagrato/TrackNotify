<?php
use Slim\App;
use App\Controllers\EmailController;
use App\Services\MailerService;
use App\Services\LoggerService;

return function (App $app, array $settings) {
    // Initialize LoggerService
    $logger = new LoggerService(
        $settings['logger']['path'],
        $settings['logger']['level'] ?? 'DEBUG'
    );

    // Load SMTP config
    $mailerConfig = require __DIR__ . '/../config/smtp.php';

    // Initialize MailerService
    $mailer = new MailerService($mailerConfig, $logger);

    // Create EmailController
    $emailController = new EmailController($mailer, $logger);

    // POST /email/send
    $app->post('/email/send', function ($request, $response) use ($emailController, $logger, $settings) {
        try {
            return $emailController->sendEmail($request, $response);
        } catch (\Throwable $e) {
            $logger->error('Email send error: ' . $e->getMessage());
            return jsonResponse($response, [
                'status' => 'error',
                'message' => 'Internal server error while sending email'
            ], 500, $settings['cors'] ?? []);
        }
    });
};
