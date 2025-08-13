<?php
require __DIR__ . '/../vendor/autoload.php';

use Ratchet\MessageComponentInterface;
use Ratchet\ConnectionInterface;
use Ratchet\App;

class AttendanceWebSocket implements MessageComponentInterface {
    protected $clients;

    public function __construct() {
        $this->clients = new \SplObjectStorage;
        echo "WebSocket server started...\n";
    }

    public function onOpen(ConnectionInterface $conn) {
        $this->clients->attach($conn);
        echo "New connection: {$conn->resourceId}\n";
    }

    public function onMessage(ConnectionInterface $from, $msg) {
        // Incoming messages from clients (optional)
        echo "Message from {$from->resourceId}: $msg\n";
    }

    public function onClose(ConnectionInterface $conn) {
        $this->clients->detach($conn);
        echo "Connection {$conn->resourceId} has disconnected\n";
    }

    public function onError(ConnectionInterface $conn, \Exception $e) {
        echo "Error: {$e->getMessage()}\n";
        $conn->close();
    }

    /**
     * Broadcast a message to all connected clients.
     */
    public function broadcast($data) {
        $json = json_encode($data);
        foreach ($this->clients as $client) {
            $client->send($json);
        }
    }
}

// Start the WebSocket server
$wsApp = new App('localhost', 8080);
$wsApp->route('/ws', new AttendanceWebSocket, ['*']);
$wsApp->run();
