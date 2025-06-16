// Namespace creation
var NX = typeof NX == "undefined" ? {} : NX;
NX.todo = typeof NX.todo == "undefined" ? {} : NX.todo;

// Array to hold tasks
NX.todo.tasks = [];

// Method to add a task
NX.todo.addTask = function (task) {
  if (task) {
    NX.todo.tasks.push(task);
    NX.todo.displayTasks();
  } else {
    console.log("Task cannot be empty.");
  }
};

// Method to remove a task
NX.todo.removeTask = function (index) {
  if (index >= 0 && index < NX.todo.tasks.length) {
    NX.todo.tasks.splice(index, 1);
    NX.todo.displayTasks();
  } else {
    console.log("Invalid task index.");
  }
};

// Method to display tasks
NX.todo.displayTasks = function () {
  var taskList = document.getElementById("taskList");
  taskList.innerHTML = ""; // Clear the list before displaying

  NX.todo.tasks.forEach(function (task, index) {
    var listItem = document.createElement("li");
    listItem.textContent = task;
    var removeButton = document.createElement("button");
    removeButton.textContent = "Remove";
    removeButton.onclick = function () {
      NX.todo.removeTask(index);
    };
    listItem.appendChild(removeButton);
    taskList.appendChild(listItem);
  });
};

// Event listener for adding a task
document.getElementById("addTaskButton").addEventListener("click", function () {
  var taskInput = document.getElementById("taskInput");
  NX.todo.addTask(taskInput.value);
  taskInput.value = ""; // Clear the input field
});
