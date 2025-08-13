# utils.py – Common helper functions for RFID listener

import os
import json
import socket
from datetime import datetime
from config import LOG_FILE

# -------------------------
# JSON Handling
# -------------------------
def load_json(file_path):
    """Load JSON file and return Python object. Returns empty list/dict if file is missing or invalid."""
    if not os.path.exists(file_path):
        return [] if file_path.endswith(".json") else {}
    try:
        with open(file_path, "r", encoding="utf-8") as f:
            return json.load(f)
    except (json.JSONDecodeError, FileNotFoundError):
        return [] if file_path.endswith(".json") else {}

def save_json(file_path, data):
    """Save Python object to JSON file."""
    with open(file_path, "w", encoding="utf-8") as f:
        json.dump(data, f, indent=4)

# -------------------------
# Logging
# -------------------------
def log_message(message):
    """Append log message to listener.log with timestamp."""
    os.makedirs(os.path.dirname(LOG_FILE), exist_ok=True)
    timestamp = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    with open(LOG_FILE, "a", encoding="utf-8") as log_file:
        log_file.write(f"[{timestamp}] {message}\n")
    print(f"[LOG] {message}")

# -------------------------
# Internet Connectivity
# -------------------------
def has_internet(host="8.8.8.8", port=53, timeout=3):
    """
    Check internet connectivity by attempting to connect to a DNS server.
    Default: Google's DNS at 8.8.8.8:53
    Returns True if online, False if offline.
    """
    try:
        socket.setdefaulttimeout(timeout)
        socket.socket(socket.AF_INET, socket.SOCK_STREAM).connect((host, port))
        return True
    except socket.error:
        return False
