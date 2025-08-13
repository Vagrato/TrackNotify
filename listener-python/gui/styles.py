# styles.py – Centralized Tkinter styles for RFID Listener GUI

# Color palette
COLORS = {
    "bg_main": "#f8f9fa",       # light background
    "bg_frame": "#ffffff",      # white frame background
    "accent": "#007bff",        # blue for highlights
    "accent_dark": "#0056b3",   # darker blue
    "text_main": "#212529",     # dark text
    "text_secondary": "#6c757d" # grey text
}

# Fonts
FONTS = {
    "title": ("Arial", 18, "bold"),
    "status": ("Arial", 12, "normal"),
    "uid": ("Consolas", 14, "bold"),
    "time": ("Arial", 12, "normal"),
    "button": ("Arial", 11, "bold")
}

# Padding defaults
PADDING = {
    "frame_padx": 10,
    "frame_pady": 5,
    "widget_padx": 5,
    "widget_pady": 5
}

# Border styles
BORDERS = {
    "frame": {"bd": 1, "relief": "solid"},
    "label": {"bd": 0}
}

# ttk Style configuration function
def apply_ttk_style(ttk_style):
    """
    Applies a modern ttk style theme to the app.
    Call this inside the main Tk window setup.
    """
    ttk_style.theme_use("clam")  # Use 'clam' for modern flat style

    # Style for buttons
    ttk_style.configure(
        "TButton",
        font=FONTS["button"],
        padding=6,
        foreground=COLORS["text_main"],
        background=COLORS["accent"]
    )
    ttk_style.map(
        "TButton",
        background=[("active", COLORS["accent_dark"])]
    )

    # Style for LabelFrames
    ttk_style.configure(
        "TLabelframe",
        background=COLORS["bg_frame"]
    )
    ttk_style.configure(
        "TLabelframe.Label",
        font=FONTS["status"],
        background=COLORS["bg_frame"],
        foreground=COLORS["text_main"]
    )

    # Style for Labels
    ttk_style.configure(
        "TLabel",
        background=COLORS["bg_frame"],
        font=FONTS["status"]
    )
