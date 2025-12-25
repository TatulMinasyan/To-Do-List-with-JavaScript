const form = document.forms[0];
const input = document.getElementById("name");
const list = document.getElementById("todo-list");

let toDoData = JSON.parse(localStorage.getItem("toDoData")) || [];
renderTasks();

console.log(toDoData);

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const taskText = input.value.trim();
  if (taskText === "") return;

  toDoData.push({
    id: Date.now(),
    task: taskText,
    completed: false,
  });

  saveData();
  renderTasks();
  form.reset();
});

list.addEventListener("click", (e) => {
  const li = e.target.closest("li");
  if (!li) return;

  const id = Number(li.dataset.id);

  if (e.target.tagName === "SPAN") {
    toDoData = toDoData.filter((task) => task.id !== id);
  } else if (e.target.tagName === "LI") {
    const task = toDoData.find((t) => t.id === id);
    if (task) task.completed = !task.completed;
  }

  saveData();
  renderTasks();
});

function saveData() {
  localStorage.setItem("toDoData", JSON.stringify(toDoData));
}

function renderTasks() {
  list.innerHTML = "";
  toDoData.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item.task;
    li.dataset.id = item.id;
    if (item.completed) li.classList.add("checked");

    const span = document.createElement("span");
    span.textContent = "×";
    li.appendChild(span);

    list.appendChild(li);
  });
}
