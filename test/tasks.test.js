const test = require("node:test");
const assert = require("node:assert");
const {
  addTask,
  getTasks,
  completeTask,
  deleteTask
} = require("../tasks");

test("adds a new academic task", () => {
  const task = addTask("Complete SWE311 assignment", "high");

  assert.strictEqual(task.title, "Complete SWE311 assignment");
  assert.strictEqual(task.priority, "high");
  assert.strictEqual(task.completed, false);
});

test("rejects an empty task title", () => {
  assert.strictEqual(addTask(""), false);
});

test("displays all tasks", () => {
  assert.strictEqual(getTasks().length, 1);
});

test("marks a task as completed", () => {
  const task = completeTask(1);

  assert.strictEqual(task.completed, true);
});

test("rejects an invalid task ID", () => {
  assert.strictEqual(completeTask(999), false);
});

test("deletes an existing task", () => {
  assert.strictEqual(deleteTask(1), true);
  assert.strictEqual(getTasks().length, 0);
});