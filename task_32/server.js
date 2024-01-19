// Task 32: Backend Node & Express - Routes and Middleware

const express = require("express");
const app = express();

// Middleware
app.use(express.json());

// Custom Middleware - Logging
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});

// Custom Middleware - Authentication (simple example)
const authMiddleware = (req, res, next) => {
  const token = req.headers.authorization;
  if (token === "Bearer valid-token") {
    next();
  } else {
    res.status(401).json({ error: "Unauthorized" });
  }
};

// Routes
app.get("/", (req, res) => {
  res.send("Welcome to Express Server");
});

// Public Routes
app.get("/api/public", (req, res) => {
  res.json({ message: "This is a public route" });
});

// Protected Routes
app.get("/api/protected", authMiddleware, (req, res) => {
  res.json({ message: "This is a protected route" });
});

// Routes with Parameters
app.get("/api/users/:id", (req, res) => {
  const userId = req.params.id;
  res.json({ message: `User ID: ${userId}` });
});

// Routes with Query Parameters
app.get("/api/search", (req, res) => {
  const query = req.query.q;
  res.json({ message: `Search results for: ${query}` });
});

// POST Route
app.post("/api/users", (req, res) => {
  const { name, email } = req.body;
  res.status(201).json({ message: "User created", user: { name, email } });
});

// PUT Route
app.put("/api/users/:id", (req, res) => {
  const userId = req.params.id;
  const { name, email } = req.body;
  res.json({ message: `User ${userId} updated`, user: { name, email } });
});

// DELETE Route
app.delete("/api/users/:id", (req, res) => {
  const userId = req.params.id;
  res.json({ message: `User ${userId} deleted` });
});

// Error Handling Middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: "Something went wrong" });
});

// 404 Handler
app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

// Start Server
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
