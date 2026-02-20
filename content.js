// content.js

let notes = [];

const btn = document.createElement("button");
btn.id = "sticky-add-btn";
btn.innerText = "+";
document.body.appendChild(btn);

btn.onclick = createNote;

chrome.runtime.sendMessage({ type: "GET_NOTES" }, stored => {
  notes = stored;
  notes.forEach(renderNote);
});

function save() {
  chrome.runtime.sendMessage({ type: "SAVE_NOTES", notes });
}

function createNote() {
  const note = {
    id: Date.now(),
    x: 100,
    y: 100,
    text: "",
    color: "#fde68a",
    w: 220,
    h: 180
  };
  notes.push(note);
  save();
  renderNote(note);
}

function renderNote(note) {
  const el = document.createElement("div");
  el.className = "sticky-note";
  el.style.left = note.x + "px";
  el.style.top = note.y + "px";
  el.style.background = note.color;
  el.style.width = note.w + "px";
  el.style.height = note.h + "px";

  el.innerHTML = `
    <div class="sticky-header">
      <input type="color" class="color-picker" value="${note.color}">
      <button class="delete-btn">✖</button>
    </div>
    <div class="sticky-content" contenteditable="true">${note.text}</div>
  `;

  document.body.appendChild(el);

  // Drag
  let offsetX, offsetY;
  el.querySelector(".sticky-header").onmousedown = e => {
    offsetX = e.clientX - el.offsetLeft;
    offsetY = e.clientY - el.offsetTop;

    document.onmousemove = e => {
      el.style.left = e.clientX - offsetX + "px";
      el.style.top = e.clientY - offsetY + "px";
    };

    document.onmouseup = () => {
      document.onmousemove = null;
      note.x = el.offsetLeft;
      note.y = el.offsetTop;
      save();
    };
  };

  // Text change
  el.querySelector(".sticky-content").oninput = e => {
    note.text = e.target.innerHTML;
    save();
  };

  // Color change
  el.querySelector(".color-picker").oninput = e => {
    note.color = e.target.value;
    el.style.background = note.color;
    save();
  };

  // Resize
  new ResizeObserver(entries => {
    note.w = el.offsetWidth;
    note.h = el.offsetHeight;
    save();
  }).observe(el);

  // Delete
  el.querySelector(".delete-btn").onclick = () => {
    notes = notes.filter(n => n.id !== note.id);
    el.remove();
    save();
  };
}