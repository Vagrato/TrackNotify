import sys
import os
import threading
import time
import tkinter as tk
from tkinter import ttk
from PIL import Image, ImageTk  # pip install pillow

# --- Fix path for imports ---
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from rfid_listener import listen_rfid
from buffer_sync import send_or_buffer, sync_buffer
from utils import load_json, log_message
from config import UID_MAP_FILE, SYNC_INTERVAL, WINDOW_TITLE, WINDOW_SIZE

class RFIDGuiApp:
    def __init__(self, root):
        self.root = root
        self.root.title(WINDOW_TITLE)
        self.root.geometry(WINDOW_SIZE)

        # Paths
        self.assets_path = os.path.join(os.path.dirname(__file__), "assets")
        self.icons_path = os.path.join(self.assets_path, "icons")

        # Load fixed-size icons
        self.logo_photo = self.load_image("logo.png", (200, 200))
        self.scan_icon_photo = self.load_icon("scan_icon.png", (32, 32))
        self.success_icon_photo = self.load_icon("success_icon.png", (24, 24))
        self.offline_icon_photo = self.load_icon("offline_icon.png", (24, 24))
        self.sync_icon_photo = self.load_icon("sync_icon.png", (24, 24))

        # Load original background image for resizing later
        self.bg_original = self.load_raw_image("background.jpg")
        self.bg_photo = None

        # Styles
        style = ttk.Style()
        style.configure("TLabel", font=("Arial", 14))
        style.configure("Title.TLabel", font=("Arial", 18, "bold"))
        style.configure("UID.TLabel", font=("Consolas", 16), foreground="blue")

        # Background label
        self.bg_label = tk.Label(root)
        self.bg_label.place(x=0, y=0, relwidth=1, relheight=1)

        # Bind resize event to adjust background
        self.root.bind("<Configure>", self.resize_background)

        # Logo
        if self.logo_photo:
            logo_label = ttk.Label(root, image=self.logo_photo)
            logo_label.pack(pady=5)

        # Title
        self.title_label = ttk.Label(root, text="RFID Attendance Listener", style="Title.TLabel", background="#ffffff")
        self.title_label.pack(pady=10)

        # Scan prompt with icon
        scan_frame = ttk.Frame(root)
        scan_frame.pack(pady=5)
        if self.scan_icon_photo:
            icon_label = ttk.Label(scan_frame, image=self.scan_icon_photo)
            icon_label.pack(side="left", padx=5)
        scan_text_label = ttk.Label(scan_frame, text="Scan a card...", style="TLabel")
        scan_text_label.pack(side="left")

        # Name and UID labels
        self.name_label = ttk.Label(root, text="", style="TLabel")
        self.name_label.pack(pady=5)

        self.uid_label = ttk.Label(root, text="", style="UID.TLabel")
        self.uid_label.pack(pady=5)

        # Status frame with icon + text
        self.status_frame = ttk.Frame(root)
        self.status_frame.pack(pady=5)
        self.status_icon_label = ttk.Label(self.status_frame)
        self.status_icon_label.pack(side="left", padx=5)
        self.status_label = ttk.Label(self.status_frame, text="Status: Idle", style="TLabel")
        self.status_label.pack(side="left")

        # Start threads
        threading.Thread(target=self.listen_for_scans, daemon=True).start()
        threading.Thread(target=self.auto_sync, daemon=True).start()

    def load_image(self, filename, size):
        """Load and resize an image from assets/."""
        try:
            path = os.path.join(self.assets_path, filename)
            img = Image.open(path)
            img = img.resize(size, Image.LANCZOS)
            return ImageTk.PhotoImage(img)
        except FileNotFoundError:
            log_message(f"Warning: {filename} not found in assets/")
            return None

    def load_icon(self, filename, size):
        """Load and resize an image from icons/."""
        try:
            path = os.path.join(self.icons_path, filename)
            img = Image.open(path)
            img = img.resize(size, Image.LANCZOS)
            return ImageTk.PhotoImage(img)
        except FileNotFoundError:
            log_message(f"Warning: {filename} not found in assets/icons/")
            return None

    def load_raw_image(self, filename):
        """Load a raw image (no resize yet)."""
        try:
            path = os.path.join(self.assets_path, filename)
            return Image.open(path)
        except FileNotFoundError:
            log_message(f"Warning: {filename} not found in assets/")
            return None

    def resize_background(self, event=None):
        """Resize background image to fit window."""
        if self.bg_original:
            resized = self.bg_original.resize((self.root.winfo_width(), self.root.winfo_height()), Image.LANCZOS)
            self.bg_photo = ImageTk.PhotoImage(resized)
            self.bg_label.config(image=self.bg_photo)

    def set_status(self, text, icon):
        """Update status text and icon."""
        self.status_label.config(text=text)
        if icon:
            self.status_icon_label.config(image=icon)
            self.status_icon_label.image = icon

    def listen_for_scans(self):
        uid_map = load_json(UID_MAP_FILE)
        while True:
            uid = listen_rfid()
            if uid:
                name = uid_map.get(uid, "Unknown Card")
                self.name_label.config(text=name)
                self.uid_label.config(text=f"UID: {uid}")
                log_message(f"Scan detected - {name} ({uid})")

                if send_or_buffer(uid):
                    self.set_status("Status: Sent to server", self.success_icon_photo)
                else:
                    self.set_status("Status: Offline/Buffered", self.offline_icon_photo)

    def auto_sync(self):
        while True:
            time.sleep(SYNC_INTERVAL)
            self.set_status("Status: Syncing...", self.sync_icon_photo)
            sync_buffer()
            self.set_status("Status: Synced or Offline", None)

if __name__ == "__main__":
    root = tk.Tk()
    app = RFIDGuiApp(root)
    root.mainloop()
