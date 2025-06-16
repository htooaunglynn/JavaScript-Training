// Namespaces
var NX = typeof NX == "undefined" ? {} : NX;
var NXTODO = typeof NXTODO == "undefined" ? {} : NXTODO;
NXTODO.DATA = {};
NXTODO.DOM = {};
NXTODO.UTIL = {};

// Log function
NX.log = function (data1, data2) {
  if (data1 !== undefined) console.log(data1);
  if (data2 !== undefined) console.log(data2);
};

// Unique ID function
NX.uniqueID = function () {
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, function (c) {
    var r = (Math.random() * 16) | 0,
      v = c == "x" ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
};

// Add task
NXTODO.DOM.addTask = function () {
  const input = document.getElementById("taskInput");
  const taskText = input.value.trim();
  if (taskText === "") return;

  const taskID = NX.uniqueID();
  const task = {
    id: taskID,
    text: taskText,
    done: false,
  };

  if (!NXTODO.DATA.tasks) NXTODO.DATA.tasks = [];
  NXTODO.DATA.tasks.push(task);
  input.value = "";

  NXTODO.DOM.renderTasks();
  NX.log("Task added:", taskText);
};

// Toggle done state
NXTODO.DOM.toggleTask = function (id) {
  const task = NXTODO.DATA.tasks.find((t) => t.id === id);
  if (task) {
    task.done = !task.done;
    NXTODO.DOM.renderTasks();
    NX.log("Task toggled:", task.text);
  }
};

// Delete task
NXTODO.DOM.deleteTask = function (id) {
  NXTODO.DATA.tasks = NXTODO.DATA.tasks.filter((t) => t.id !== id);
  NXTODO.DOM.renderTasks();
  NX.log("Task deleted:", id);
};

// Render all tasks
NXTODO.DOM.renderTasks = function () {
  const list = document.getElementById("taskList");
  list.innerHTML = "";

  NXTODO.DATA.tasks.forEach((task) => {
    const li = document.createElement("li");
    li.innerHTML = `
                    <span onclick="NXTODO.DOM.toggleTask('${
                      task.id
                    }')" class="${task.done ? "done" : ""}">
                        ${task.text}
                    </span>
                    <button onclick="NXTODO.DOM.deleteTask('${
                      task.id
                    }')">❌</button>
                `;
    list.appendChild(li);
  });
};

// Init
window.onload = function () {
  NXTODO.DATA.tasks = [];
};
