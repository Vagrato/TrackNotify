# buffer_sync.py – Handles offline storage and syncing of RFID scans

import sys
import os
from datetime import datetime
import requests

# --- Fix import path so this works no matter where it's run from ---
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

from utils import load_json, save_json, log_message, has_internet
from config import API_ENDPOINT, BUFFER_FILE

# -------------------------
# Add a scan to the buffer
# -------------------------
def add_to_buffer(uid):
    """Save a scan to buffer.json with a timestamp."""
    buffer_data = load_json(BUFFER_FILE)
    buffer_data.append({
        "uid": uid,
        "timestamp": datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    })
    save_json(BUFFER_FILE, buffer_data)
    log_message(f"Offline save: {uid}")

# -------------------------
# Send immediately or buffer if offline/fail
# -------------------------
def send_or_buffer(uid):
    """
    Send UID to API immediately if online, else buffer.
    Returns True if sent successfully, False if buffered.
    """
    if has_internet():
        try:
            response = requests.post(API_ENDPOINT, json={"uid": uid}, timeout=5)
            if response.status_code == 200:
                log_message(f"Sent to server: {uid}")
                return True
            else:
                log_message(f"Server error {response.status_code}, buffering UID {uid}")
                add_to_buffer(uid)
                return False
        except requests.RequestException as e:
            log_message(f"Send failed ({e}), buffering UID {uid}")
            add_to_buffer(uid)
            return False
    else:
        log_message(f"No internet, buffering UID {uid}")
        add_to_buffer(uid)
        return False

# -------------------------
# Sync buffered scans to server
# -------------------------
def sync_buffer():
    """Send all buffered scans to the server if online."""
    buffer_data = load_json(BUFFER_FILE)

    if not buffer_data:
        log_message("No data to sync.")
        return

    if not has_internet():
        log_message("Cannot sync - No internet connection.")
        return

    log_message(f"Attempting to sync {len(buffer_data)} record(s)...")

    try:
        response = requests.post(API_ENDPOINT, json={"data": buffer_data}, timeout=5)

        if response.status_code == 200:
            log_message("Sync successful! Clearing buffer.")
            save_json(BUFFER_FILE, [])
        else:
            log_message(f"Sync failed. Server returned {response.status_code}: {response.text}")

    except requests.RequestException as e:
        log_message(f"Sync error: {e}")

# -------------------------
# Test run (manual)
# -------------------------
if __name__ == "__main__":
    sync_buffer()
