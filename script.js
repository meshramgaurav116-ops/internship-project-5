let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let filter = "all";

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function showTasks() {
  let list = document.getElementById("taskList");
  list.innerHTML = "";

  tasks.forEach((task, index) => {

    if (filter === "completed" && !task.done) return;

    let li = document.createElement("li");
    li.textContent = task.text;

    if (task.done) {
      li.style.textDecoration = "line-through";
    }

    // Mark complete
    li.onclick = function () {
      tasks[index].done = !tasks[index].done;
      saveTasks();
      showTasks();
    };

    // Right click to delete
    li.oncontextmenu = function (e) {
      e.preventDefault();
      tasks.splice(index, 1);
      saveTasks();
      showTasks();
    };

    list.appendChild(li);
  });
}

function addTask() {
  let input = document.getElementById("taskInput");

  if (input.value === "") return;

  tasks.push({ text: input.value, done: false });
  saveTasks();

  input.value = "";
  showTasks();
}

function filterTasks(type) {
  filter = type;
  showTasks();
}

showTasks();
