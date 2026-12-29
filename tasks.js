let tasks = [];
let nextId = 1;

function addTask(title, priority = "medium") {
  if (typeof title !== "string" || title.trim() === "") {
    return false;
  }

  const task = {
    id: nextId++,
    title: title.trim(),
    priority,
    completed: false
  };

  tasks.push(task);
  return task;
}

function getTasks() {
  return tasks;
}

function completeTask(id) {
  const task = tasks.find((item) => item.id === id);

  if (!task) {
    return false;
  }

  task.completed = true;
  return task;
}

function deleteTask(id) {
  const initialLength = tasks.length;
  tasks = tasks.filter((task) => task.id !== id);

  return tasks.length < initialLength;
}

module.exports = {
  addTask,
  getTasks,
  completeTask,
  deleteTask
};