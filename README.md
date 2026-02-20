# 📝 Session Sticky Notes – Chrome Extension

A lightweight Chrome extension that lets you create **temporary sticky notes directly inside web pages**.  
Notes persist across tabs and reloads during the current browser session and are **automatically cleared when Chrome is fully closed**.

No accounts. No tracking. No permanent storage.

---

## ✨ Features

- ➕ Create unlimited sticky notes  
- 🖱 Drag & reposition notes  
- ↔ Resize notes  
- 🎨 Change note color  
- ✏ Inline text editing  
- 🗑 Delete individual notes  
- 🌙 Dark mode  
- 🔁 Optional Chrome Sync support  
- ⌨ Keyboard shortcut for quick note creation  
- 💾 Session-based persistence (auto-clears on browser close)  

---

## 📸 Screenshots

![Screenshot 1](images/ss-1.png)
![Screenshot 2](images/ss-2.png)
![Screenshot 3](images/ss-3.png)
![Screenshot 4](images/ss-4.png)
![Screenshot 5](images/ss-5.png)

---

## 🛠 Tech Stack

- Vanilla JavaScript  
- HTML & CSS  
- Chrome Extension Manifest V3  
- Chrome Storage (session & sync)

---

## 📂 Project Structure

```

sticky-session-notes/
│
├── manifest.json
├── background.js
├── content.js
├── styles.css
│
├── popup/
│   ├── popup.html
│   └── popup.js
│
├── icons/
│   └── icon128.png
│
├── images/
│   └── ss-1.png ... ss-5.png
│
└── README.md

```

---

## 🚀 Installation (Local Development)

1. Open Chrome  
2. Navigate to:

```

chrome://extensions

```

3. Enable **Developer Mode** (top-right)  
4. Click **Load unpacked**  
5. Select the project folder  

The extension will now appear in your toolbar.

---

## ▶ How To Use

- Click **Create Sticky Note** button on any webpage  
- Drag notes using the top bar  
- Resize from bottom-right corner  
- Edit text by clicking inside note  
- Change color using color picker  
- Delete using ✖ button  

---

## ⌨ Keyboard Shortcut

Create a new sticky note:

```

Ctrl + Shift + Y

```

(You can customize this in Chrome → Extensions → Keyboard shortcuts)

---

## ⚙ Popup Options

- Toggle Dark Mode  
- Enable / Disable Chrome Sync  
- Clear all notes  

---

## 🧠 Storage Behavior

| Storage Type | Purpose |
|-------------|--------|
| chrome.storage.session | Default note storage (cleared on browser close) |
| chrome.storage.sync | Optional cloud sync when enabled |

If Sync is OFF → notes exist only during current session.  
If Sync is ON → notes persist across devices.

---

## 🔐 Privacy

- No analytics  
- No tracking  
- No network requests  
- All data stored locally in browser  

---

## 📦 Packaging Extension

1. Open `chrome://extensions`  
2. Developer Mode → **Pack extension**  
3. Select project folder  
4. Chrome generates `.crx` file  

---

## 🧩 Future Enhancements (Planned)

- Export / Import notes  
- Search notes  
- Per-site notes  
- Folder organization  
- Encryption for synced notes  

---

## 📜 License

MIT License – Free for personal and commercial use.

---

## 👨‍💻 Author

Built by **Rounak Bag**  
Full-stack developer | Web & AI enthusiast

---

⭐ If you find this useful, consider starring the repository!