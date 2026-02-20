// background.js

const DEFAULT_SETTINGS = {
  theme: "light",
  syncEnabled: false
};

chrome.runtime.onInstalled.addListener(() => {
  chrome.storage.session.set({
    notes: [],
    settings: DEFAULT_SETTINGS
  });
});

// choose correct storage
function store(syncEnabled) {
  return syncEnabled ? chrome.storage.sync : chrome.storage.session;
}

// message router
chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {

  if (msg.type === "GET_NOTES") {
    chrome.storage.session.get(["notes","settings"], data => {
      const s = data.settings || DEFAULT_SETTINGS;
      store(s.syncEnabled).get("notes", res => {
        sendResponse(res.notes || []);
      });
    });
    return true;
  }

  if (msg.type === "SAVE_NOTES") {
    chrome.storage.session.get("settings", data => {
      store(data.settings.syncEnabled).set({ notes: msg.notes });
    });
  }

  if (msg.type === "GET_SETTINGS") {
    chrome.storage.session.get("settings", data => {
      sendResponse(data.settings || DEFAULT_SETTINGS);
    });
    return true;
  }

  if (msg.type === "SAVE_SETTINGS") {
    chrome.storage.session.set({ settings: msg.settings });
  }

});

// keyboard shortcut
chrome.commands.onCommand.addListener(cmd => {
  if (cmd === "new-note") {
    chrome.tabs.query({ active:true, currentWindow:true }, tabs => {
      chrome.tabs.sendMessage(tabs[0].id, { type:"NEW_NOTE" });
    });
  }
});