const list = document.getElementById("list");
const form = document.getElementById("form");
const title = document.getElementById("title");

async function load() {
  const res = await fetch("/api/tasks");
  const tasks = await res.json();

  list.innerHTML = tasks.map(t => `
    <li class="${t.done ? "done" : ""}">
      <span title="${escapeHtml(t.title)}">${escapeHtml(t.title)}</span>
      <button data-id="${t.id}">Toggle</button>
    </li>
  `).join("");

  list.querySelectorAll("button").forEach(b => b.onclick = async () => {
    await fetch(`/api/tasks/${b.dataset.id}/toggle`, { method: "PATCH" });
    load();
  });
}

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, (m) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  }[m]));
}

form.onsubmit = async (e) => {
  e.preventDefault();
  const value = title.value.trim();
  if (value.length < 2) return;

  const res = await fetch("/api/tasks", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title: value })
  });

  if (!res.ok) {
    alert("No se pudo crear la tarea.");
    return;
  }

  title.value = "";
  load();
};

load();
