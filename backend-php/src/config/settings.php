<?php
return [
    // Logger configuration
    'logger' => [
        'path'  => __DIR__ . '/../../logs/app.log', // Log file path
        'level' => 'DEBUG' // Options: DEBUG, INFO, WARNING, ERROR
    ],

    // CORS configuration
    'cors' => [
        'allowed_origins' => '*', // Change to your frontend domain in production
        'allowed_methods' => 'GET,POST,PUT,DELETE,OPTIONS',
        'allowed_headers' => 'Content-Type,Authorization,X-API-KEY'
    ],

    // SMTP Email configuration
    'smtp' => [
        'host'       => 'smtp.example.com',
        'port'       => 587,
        'encryption' => 'tls', // Options: 'tls', 'ssl', or ''
        'username'   => 'your_email@example.com',
        'password'   => 'your_password',
        'from_email' => 'no-reply@example.com',
        'from_name'  => 'TRACKnNOTIFY'
    ],

    // App settings
    'app' => [
        'debug' => true, // Show error details (set to false in production)
    ]
];
