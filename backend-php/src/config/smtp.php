<?php
/**
 * Loads SMTP configuration from settings.php
 */
$settings = require __DIR__ . '/settings.php';

if (!isset($settings['smtp']) || !is_array($settings['smtp'])) {
    throw new \RuntimeException('SMTP settings are missing in settings.php');
}

return $settings['smtp'];
