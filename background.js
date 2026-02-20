// background.js

chrome.runtime.onInstalled.addListener(() => {
    chrome.storage.session.set({ notes: [] });
  });
  
  // message bridge
  chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
    if (msg.type === "GET_NOTES") {
      chrome.storage.session.get("notes", data => {
        sendResponse(data.notes || []);
      });
      return true;
    }
  
    if (msg.type === "SAVE_NOTES") {
      chrome.storage.session.set({ notes: msg.notes });
    }
  });