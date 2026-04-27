let tasks = [];

function addTask() {
  let text = taskInput.value;
  if (text === "") return;

  tasks.push({ text, done: false });
  taskInput.value = "";
  showTasks();
}

function showTasks() {
  taskList.innerHTML = "";
  tasks.forEach((task, i) => {
    taskList.innerHTML += `
      <div class="list-item">
        <span class="${task.done ? 'done' : ''}" onclick="toggle(${i})">
          ${task.text}
        </span>
        <button onclick="removeTask(${i})">X</button>
      </div>`;
  });
}

function toggle(i) {
  tasks[i].done = !tasks[i].done;
  showTasks();
}

function removeTask(i) {
  tasks.splice(i, 1);
  showTasks();
}
