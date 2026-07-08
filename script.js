// やることノート — シンプルなTODOアプリ
// GitHub講座デモ用: このファイルはロジック担当です

const form = document.getElementById("add-form");
const input = document.getElementById("task-input");
const list = document.getElementById("task-list");
const countLabel = document.getElementById("count");
const notebook = document.querySelector(".notebook");

let tasks = [
  { id: 1, text: "GitHubにサインアップする", done: true },
  { id: 2, text: "はじめてのリポジトリを作る", done: false },
  { id: 3, text: "git add と git commit を試す", done: false },
];
let nextId = 4;

function render() {
  list.innerHTML = "";

  tasks.forEach((task) => {
    const li = document.createElement("li");
    li.className = "task" + (task.done ? " task--done" : "");

    li.innerHTML = `
      <input type="checkbox" class="task__checkbox" ${task.done ? "checked" : ""} aria-label="${task.text} を完了にする">
      <span class="task__label">${task.text}</span>
      <span class="task__stamp">済</span>
      <button type="button" class="task__remove" aria-label="${task.text} を削除する">×</button>
    `;

    li.querySelector(".task__checkbox").addEventListener("change", () => {
      toggleTask(task.id);
    });

    li.querySelector(".task__remove").addEventListener("click", () => {
      removeTask(task.id);
    });

    list.appendChild(li);
  });

  const remaining = tasks.filter((t) => !t.done).length;
  countLabel.textContent = `きょうの タスクは ${remaining} 個`;

  notebook.classList.toggle("is-empty", tasks.length === 0);
}

function addTask(text) {
  if (!text.trim()) return;
  tasks.push({ id: nextId++, text: text.trim(), done: false });
  render();
}

function toggleTask(id) {
  tasks = tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t));
  render();
}

function removeTask(id) {
  tasks = tasks.filter((t) => t.id !== id);
  render();
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  addTask(input.value);
  input.value = "";
  input.focus();
});

render();
