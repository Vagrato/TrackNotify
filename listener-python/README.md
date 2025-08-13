Alright — here’s your **`README.md`** in plain text format for the `listener-python` component of your capstone.
It documents setup, features, and the new online/offline behavior.

---

**📄 README.md (Text Format)**

```
# TRACKnNOTIFY – Listener-Python

This component is the **RFID listener** and **Tkinter-based GUI** for the TRACKnNOTIFY system.  
It captures RFID scans from a USB RFID reader, displays them in a GUI, logs events, and sends the data to the backend.  
If offline, it stores scans locally in a buffer file (`buffer.json`) and syncs them automatically when internet returns.

---

## 📌 Features
- **RFID Scan Capture** – Reads UIDs from HID/Serial RFID readers.
- **GUI Display** – Shows cardholder name, UID, and connection status.
- **Online Mode** – Sends scans directly to backend API in real time.
- **Offline Mode** – Saves scans to `buffer.json` for later sync.
- **Auto Sync** – Uploads all buffered scans every `SYNC_INTERVAL` seconds.
- **Logging** – All events stored in `logs/listener.log`.
- **UID Mapping** – Looks up names from `uid_map.json`.

---

## 📂 Folder Structure
```

listener-python/
│
├── gui/
│   ├── gui\_app.py         # Tkinter GUI main script
│   ├── styles.py          # Tkinter widget styles
│   └── assets/            # Images/icons
│       ├── logo.png
│       └── icons/
│           └── scan\_icon.png
│
├── rfid\_listener.py       # RFID reading logic
├── buffer\_sync.py         # Offline → online sync + send\_or\_buffer()
├── config.py              # Configuration constants
├── utils.py               # Helper functions
├── buffer.json            # Offline data buffer
├── uid\_map.json           # UID-to-name mapping
├── logs/
│   └── listener.log       # Event logs
├── requirements.txt       # Python dependencies
└── README.md              # This documentation

````

---

## 🛠 Installation & Setup

### 1. Create Virtual Environment
```bash
cd listener-python
python -m venv venv
````

### 2. Activate Virtual Environment

* **Windows (CMD)**:

```bash
venv\Scripts\activate
```

* **PowerShell**:

```powershell
venv\Scripts\Activate.ps1
```

* **Mac/Linux**:

```bash
source venv/bin/activate
```

### 3. Install Dependencies

```bash
pip install -r requirements.txt
```

### 4. Run the GUI

```bash
python gui/gui_app.py
```

---

## 🌐 Configuration

Edit `config.py` to set:

* **API\_ENDPOINT** – URL of your backend API.
* **SYNC\_INTERVAL** – Auto-sync interval in seconds.
* **UID\_MAP\_FILE** – Path to `uid_map.json`.

---

## 🧪 Testing Without RFID Reader

* Enable test mode in `rfid_listener.py` to type fake UIDs in the console.
* Or manually add entries to `buffer.json` and run:

```bash
python buffer_sync.py
```

---

## 📄 License

This project is part of the TRACKnNOTIFY capstone and is for educational use only.

---

```

---

If you want, I can also add **manual fake-UID testing instructions** directly into this README so your teammates know how to test it without hardware.  
That way you won’t have to explain it each time someone sets up the project.
```
