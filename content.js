// content.js

let notes = [];
let saveTimer;

// floating button
const btn = document.createElement("button");
btn.id = "sticky-add-btn";
btn.innerHTML = `<span>＋</span> Create Sticky Note`;
document.body.appendChild(btn);
btn.onclick = createNote;

// apply theme
chrome.runtime.sendMessage({type:"GET_SETTINGS"}, s=>{
  if(s.theme==="dark") document.body.classList.add("dark");
});

// load notes
chrome.runtime.sendMessage({type:"GET_NOTES"}, data=>{
  notes = data;
  notes.forEach(renderNote);
});

// debounce save
function save(){
  clearTimeout(saveTimer);
  saveTimer = setTimeout(()=>{
    chrome.runtime.sendMessage({type:"SAVE_NOTES", notes});
  },300);
}

// keyboard create
chrome.runtime.onMessage.addListener(msg=>{
  if(msg.type==="NEW_NOTE") createNote();
});

function createNote(){
  const note={
    id:Date.now(),
    x:100,y:100,w:220,h:180,
    text:"",
    color:"#fde68a"
  };
  notes.push(note);
  save();
  renderNote(note);
}

function renderNote(note){

  const el=document.createElement("div");
  el.className="sticky-note";
  Object.assign(el.style,{
    left:note.x+"px",
    top:note.y+"px",
    width:note.w+"px",
    height:note.h+"px",
    background:note.color
  });

  el.innerHTML=`
    <div class="sticky-header">
      <input type="color" class="color" value="${note.color}">
      <button class="del">✖</button>
    </div>
    <div class="sticky-content" contenteditable>${note.text}</div>
  `;

  document.body.appendChild(el);

  // drag
  let ox,oy;
  el.querySelector(".sticky-header").onmousedown=e=>{
    ox=e.clientX-el.offsetLeft;
    oy=e.clientY-el.offsetTop;

    document.onmousemove=e=>{
      el.style.left=e.clientX-ox+"px";
      el.style.top=e.clientY-oy+"px";
    };
    document.onmouseup=()=>{
      document.onmousemove=null;
      note.x=el.offsetLeft;
      note.y=el.offsetTop;
      save();
    };
  };

  // text
  el.querySelector(".sticky-content").oninput=e=>{
    note.text=e.target.innerHTML;
    save();
  };

  // color
  el.querySelector(".color").oninput=e=>{
    note.color=e.target.value;
    el.style.background=note.color;
    save();
  };

  // resize
  new ResizeObserver(()=>{
    note.w=el.offsetWidth;
    note.h=el.offsetHeight;
    save();
  }).observe(el);

  // delete
  el.querySelector(".del").onclick=()=>{
    notes=notes.filter(n=>n.id!==note.id);
    el.remove();
    save();
  };
}