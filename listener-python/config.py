# config.py – Central configuration for RFID listener

import os

# -------------------------
# API & Networking
# -------------------------
API_ENDPOINT = "http://localhost:5000/api/attendance"  
# Change to your backend API endpoint when deployed
# Example for live server:
# API_ENDPOINT = "https://tracknnotify-backend.onrender.com/api/attendance"

# -------------------------
# Sync Settings
# -------------------------
SYNC_INTERVAL = 30  # Seconds between automatic sync attempts

# -------------------------
# File Paths
# -------------------------
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
BUFFER_FILE = os.path.join(BASE_DIR, "buffer.json")
UID_MAP_FILE = os.path.join(BASE_DIR, "uid_map.json")
LOG_FILE = os.path.join(BASE_DIR, "logs", "listener.log")

# -------------------------
# RFID Reader Mode
# -------------------------
READ_MODE = "HID"  # Options: "HID" (keyboard-like) or "SERIAL"

# -------------------------
# Serial Mode Settings (only used if READ_MODE = "SERIAL")
# -------------------------
SERIAL_PORT = "COM3"  # Windows example: COM3, Linux example: /dev/ttyUSB0
BAUD_RATE = 9600
TIMEOUT = 1  # Seconds

# -------------------------
# UI Settings
# -------------------------
WINDOW_TITLE = "TRACKnNOTIFY - RFID Listener"
WINDOW_SIZE = "500x300"
