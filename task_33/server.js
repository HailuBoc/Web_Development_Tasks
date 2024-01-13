// Task 33: Backend Node & Express - Building a REST API

const express = require("express");
const app = express();

// Middleware
app.use(express.json());

// In-memory database (for demonstration)
let tasks = [
  { id: 1, title: "Learn Express", completed: false },
  { id: 2, title: "Build REST API", completed: false },
  { id: 3, title: "Connect to Database", completed: false }
];

let nextId = 4;

// GET all tasks
app.get("/api/tasks", (req, res) => {
  res.json(tasks);
});

// GET task by ID
app.get("/api/tasks/:id", (req, res) => {
  const task = tasks.find(t => t.id === parseInt(req.params.id));
  if (!task) {
    return res.status(404).json({ error: "Task not found" });
  }
  res.json(task);
});

// CREATE new task
app.post("/api/tasks", (req, res) => {
  const { title } = req.body;
  
  if (!title) {
    return res.status(400).json({ error: "Title is required" });
  }
  
  const newTask = {
    id: nextId++,
    title: title,
    completed: false
  };
  
  tasks.push(newTask);
  res.status(201).json(newTask);
});

// UPDATE task
app.put("/api/tasks/:id", (req, res) => {
  const task = tasks.find(t => t.id === parseInt(req.params.id));
  
  if (!task) {
    return res.status(404).json({ error: "Task not found" });
  }
  
  if (req.body.title) {
    task.title = req.body.title;
  }
  
  if (req.body.completed !== undefined) {
    task.completed = req.body.completed;
  }
  
  res.json(task);
});

// DELETE task
app.delete("/api/tasks/:id", (req, res) => {
  const index = tasks.findIndex(t => t.id === parseInt(req.params.id));
  
  if (index === -1) {
    return res.status(404).json({ error: "Task not found" });
  }
  
  const deletedTask = tasks.splice(index, 1);
  res.json({ message: "Task deleted", task: deletedTask[0] });
});

// Error handling
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: "Internal server error" });
});

// Start Server
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`REST API Server running on port ${PORT}`);
  console.log("Available endpoints:");
  console.log("GET /api/tasks - Get all tasks");
  console.log("GET /api/tasks/:id - Get task by ID");
  console.log("POST /api/tasks - Create new task");
  console.log("PUT /api/tasks/:id - Update task");
  console.log("DELETE /api/tasks/:id - Delete task");
});
