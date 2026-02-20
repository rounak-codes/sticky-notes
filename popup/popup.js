document.getElementById("clear").onclick = () => {
    chrome.storage.session.set({ notes: [] });
    chrome.tabs.reload();
  };