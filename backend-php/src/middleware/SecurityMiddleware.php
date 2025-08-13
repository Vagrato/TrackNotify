<?php
namespace App\Middleware;

use Psr\Http\Message\ServerRequestInterface as Request;
use Psr\Http\Message\ResponseInterface as Response;

class SecurityMiddleware
{
    private $validApiKey;

    public function __construct($settings)
    {
        // Load API key from settings or environment variable
        if (isset($settings['api_key']) && !empty($settings['api_key'])) {
            $this->validApiKey = $settings['api_key'];
        } else {
            $this->validApiKey = getenv('API_KEY') ?: null;
        }
    }

    public function __invoke(Request $request, Response $response, callable $next)
    {
        $apiKey = $request->getHeaderLine('X-API-KEY');

        if (empty($this->validApiKey)) {
            $response->getBody()->write(json_encode([
                'status' => 'error',
                'message' => 'Server API key not configured'
            ]));
            return $response
                ->withHeader('Content-Type', 'application/json')
                ->withStatus(500);
        }

        if ($apiKey !== $this->validApiKey) {
            $response->getBody()->write(json_encode([
                'status' => 'error',
                'message' => 'Unauthorized: Invalid API key'
            ]));
            return $response
                ->withHeader('Content-Type', 'application/json')
                ->withStatus(401);
        }

        return $next($request, $response);
    }
}
