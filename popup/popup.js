const dark=document.getElementById("dark");
const sync=document.getElementById("sync");
const clear=document.getElementById("clear");

chrome.runtime.sendMessage({type:"GET_SETTINGS"},s=>{
  dark.checked=s.theme==="dark";
  sync.checked=s.syncEnabled;
});

dark.onchange=sync.onchange=()=>{
  chrome.runtime.sendMessage({
    type:"SAVE_SETTINGS",
    settings:{
      theme:dark.checked?"dark":"light",
      syncEnabled:sync.checked
    }
  });
};

clear.onclick=()=>{
  chrome.runtime.sendMessage({type:"SAVE_NOTES",notes:[]});
  chrome.tabs.reload();
};