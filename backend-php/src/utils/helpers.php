<?php

use Psr\Http\Message\ResponseInterface as Response;

/**
 * Send a standardized JSON response with CORS support
 */
function jsonResponse(Response $response, array $data, int $statusCode = 200, array $corsConfig = []): Response
{
    $payload = json_encode($data, JSON_UNESCAPED_UNICODE);
    $response->getBody()->write($payload);

    $headers = [
        'Content-Type'                 => 'application/json',
        'Access-Control-Allow-Origin'  => $corsConfig['allowed_origins'] ?? '*',
        'Access-Control-Allow-Methods' => $corsConfig['allowed_methods'] ?? 'GET,POST,PUT,DELETE,OPTIONS',
        'Access-Control-Allow-Headers' => $corsConfig['allowed_headers'] ?? 'Content-Type,Authorization,X-API-KEY'
    ];

    foreach ($headers as $key => $value) {
        $response = $response->withHeader($key, is_array($value) ? implode(',', $value) : $value);
    }

    return $response->withStatus($statusCode);
}

/**
 * Sanitize input data to prevent XSS & SQL injection
 */
function sanitizeInput(string $input): string
{
    return htmlspecialchars(strip_tags(trim($input)), ENT_QUOTES, 'UTF-8');
}

/**
 * Generate a random secure token
 */
function generateToken(int $length = 32): string
{
    return bin2hex(random_bytes($length));
}

/**
 * Validate email address format
 */
function isValidEmail(string $email): bool
{
    return filter_var($email, FILTER_VALIDATE_EMAIL) !== false;
}
