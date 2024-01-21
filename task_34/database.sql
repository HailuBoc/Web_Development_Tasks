-- Task 34: Database and PostgreSQL Basics - CRUD Operations

-- Create tasks table
CREATE TABLE tasks (
  id SERIAL PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  completed BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create users table
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create notes table
CREATE TABLE notes (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
  title VARCHAR(255) NOT NULL,
  content TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- INSERT - Create new records
INSERT INTO users (name, email) VALUES
  ('John Doe', 'john@example.com'),
  ('Jane Smith', 'jane@example.com'),
  ('Bob Johnson', 'bob@example.com');

INSERT INTO tasks (title, description, completed) VALUES
  ('Learn PostgreSQL', 'Master SQL basics and advanced queries', FALSE),
  ('Build REST API', 'Create a complete REST API with Node.js', FALSE),
  ('Deploy Application', 'Deploy the application to production', FALSE);

INSERT INTO notes (user_id, title, content) VALUES
  (1, 'First Note', 'This is my first note'),
  (1, 'Second Note', 'This is my second note'),
  (2, 'Jane Note', 'Jane''s note content');

-- SELECT - Read records
SELECT * FROM users;
SELECT * FROM tasks;
SELECT * FROM notes;

-- SELECT with WHERE clause
SELECT * FROM tasks WHERE completed = FALSE;
SELECT * FROM users WHERE email = 'john@example.com';

-- SELECT with JOIN
SELECT notes.title, notes.content, users.name
FROM notes
JOIN users ON notes.user_id = users.id;

-- UPDATE - Modify records
UPDATE tasks SET completed = TRUE WHERE id = 1;
UPDATE users SET name = 'John Updated' WHERE id = 1;

-- DELETE - Remove records
DELETE FROM tasks WHERE id = 3;
DELETE FROM notes WHERE id = 1;

-- Aggregate functions
SELECT COUNT(*) as total_tasks FROM tasks;
SELECT COUNT(*) as total_users FROM users;
SELECT COUNT(*) as user_notes FROM notes WHERE user_id = 1;

-- ORDER BY
SELECT * FROM tasks ORDER BY created_at DESC;
SELECT * FROM users ORDER BY name ASC;

-- LIMIT
SELECT * FROM tasks LIMIT 5;
SELECT * FROM notes LIMIT 10 OFFSET 5;
