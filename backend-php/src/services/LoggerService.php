<?php
namespace App\Services;

use Monolog\Logger;
use Monolog\Handler\StreamHandler;
use Monolog\Formatter\LineFormatter;

class LoggerService
{
    private Logger $logger;

    public function __construct(string $logPath, string $logLevel = 'DEBUG')
    {
        // Ensure log directory exists
        $logDir = dirname($logPath);
        if (!is_dir($logDir)) {
            mkdir($logDir, 0775, true);
        }

        // Create a custom formatter for cleaner logs
        $dateFormat = "Y-m-d H:i:s";
        $output = "[%datetime%] %level_name%: %message%\n";
        $formatter = new LineFormatter($output, $dateFormat, true, true);

        // Set up logger with configurable level
        $this->logger = new Logger('app_logger');
        $handler = new StreamHandler($logPath, Logger::toMonologLevel($logLevel));
        $handler->setFormatter($formatter);
        $this->logger->pushHandler($handler);
    }

    public function info(string $message): void
    {
        $this->logger->info($message);
    }

    public function error(string $message): void
    {
        $this->logger->error($message);
    }

    public function warning(string $message): void
    {
        $this->logger->warning($message);
    }

    public function log(string $level, string $message): void
    {
        $this->logger->log(Logger::toMonologLevel($level), $message);
    }
}
