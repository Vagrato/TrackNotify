# rfid_listener.py – Reads UID from USB RFID Reader (HID or Serial)

import sys
import time
import serial  # from pyserial
import platform

# -------------------------
# SETTINGS
# -------------------------
READ_MODE = "HID"  # "HID" or "SERIAL"

# Serial mode settings (only used if READ_MODE = "SERIAL")
SERIAL_PORT = "COM3"       # Change to your RFID reader's COM port
BAUD_RATE = 9600           # Common baud rate for RFID readers
TIMEOUT = 1                # Timeout in seconds

# -------------------------
# HID Mode: Keyboard Emulation Reader
# -------------------------
def listen_hid():
    """
    Reads RFID UID from stdin (keyboard-like RFID reader).
    """
    print("[INFO] Listening for RFID scans (HID mode)...")
    try:
        uid = input().strip()
        if uid:
            return uid
    except KeyboardInterrupt:
        print("\n[INFO] HID listening stopped.")
    return None

# -------------------------
# Serial Mode: USB-to-Serial RFID Reader
# -------------------------
def listen_serial():
    """
    Reads RFID UID from serial-connected reader.
    """
    print(f"[INFO] Connecting to {SERIAL_PORT} at {BAUD_RATE} baud...")
    try:
        with serial.Serial(SERIAL_PORT, BAUD_RATE, timeout=TIMEOUT) as ser:
            while True:
                data = ser.readline().decode(errors="ignore").strip()
                if data:
                    return data
    except serial.SerialException as e:
        print(f"[ERROR] Serial connection failed: {e}")
        time.sleep(2)
    except KeyboardInterrupt:
        print("\n[INFO] Serial listening stopped.")
    return None

# -------------------------
# Public Function for GUI
# -------------------------
def listen_rfid():
    """
    Detects RFID UID using the selected READ_MODE.
    This is the function the GUI will call.
    """
    if READ_MODE.upper() == "HID":
        return listen_hid()
    elif READ_MODE.upper() == "SERIAL":
        return listen_serial()
    else:
        raise ValueError(f"Invalid READ_MODE: {READ_MODE}")

# -------------------------
# Test Run
# -------------------------
if __name__ == "__main__":
    print("[TEST] RFID listener running...")
    while True:
        uid = listen_rfid()
        if uid:
            print(f"[SCAN] UID detected: {uid}")
