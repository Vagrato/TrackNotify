<?php
declare(strict_types=1);

use Slim\Factory\AppFactory;
use Slim\Middleware\ErrorMiddleware;
use Psr\Http\Message\ResponseInterface as Response;
use Psr\Http\Message\ServerRequestInterface as Request;

require __DIR__ . '/../vendor/autoload.php';

// Load helpers globally
require_once __DIR__ . '/../src/utils/helpers.php';

// Load settings
$settings = require __DIR__ . '/../src/config/settings.php';

// Create Slim App (without a container)
$app = AppFactory::create();

// Global CORS Middleware
$app->add(function (Request $request, Response $response, callable $next) use ($settings) {
    $cors = $settings['cors'] ?? [
        'allowed_origins' => '*',
        'allowed_methods' => 'GET,POST,PUT,DELETE,OPTIONS',
        'allowed_headers' => 'Content-Type,Authorization,X-API-KEY'
    ];

    $response = $next($request, $response);

    foreach ($cors as $key => $value) {
        $headerName = match ($key) {
            'allowed_origins' => 'Access-Control-Allow-Origin',
            'allowed_methods' => 'Access-Control-Allow-Methods',
            'allowed_headers' => 'Access-Control-Allow-Headers',
            default => null
        };
        if ($headerName) {
            $response = $response->withHeader($headerName, is_array($value) ? implode(',', $value) : $value);
        }
    }

    return $response;
});

// Handle preflight OPTIONS requests
$app->options('/{routes:.+}', function (Request $request, Response $response) {
    return $response->withStatus(200);
});

// Error Middleware
$errorMiddleware = new ErrorMiddleware(
    $app->getCallableResolver(),
    $app->getResponseFactory(),
    true, // displayErrorDetails
    true, // logErrors
    true  // logErrorDetails
);
$app->add($errorMiddleware);

// Load routes (pass $settings)
(require __DIR__ . '/../src/routes/emailRoutes.php')($app, $settings);

// Run app
$app->run();
