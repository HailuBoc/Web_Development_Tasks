# Task 36: Final Project - Build a Full-Stack Application

## Project Overview
Build a complete full-stack application with frontend, backend, and database. Choose one of the project options below.

## Project Options

### Option 1: Task Manager Application
A web application to manage tasks with create, read, update, and delete functionality.

**Features:**
- Add new tasks
- View all tasks
- Mark tasks as complete/incomplete
- Edit task details
- Delete tasks
- Filter tasks by status

### Option 2: Notes App
A note-taking application where users can create, organize, and manage notes.

**Features:**
- Create new notes
- View all notes
- Edit note content
- Delete notes
- Search notes
- Organize notes by categories

## Project Structure

```
project/
├── client/
│   ├── src/
│   │   ├── App.js
│   │   ├── App.css
│   │   ├── index.js
│   │   └── components/
│   │       ├── TaskForm.js
│   │       ├── TaskList.js
│   │       └── TaskItem.js
│   └── package.json
├── server/
│   ├── index.js
│   ├── db.js
│   ├── routes/
│   │   └── tasks.js
│   └── package.json
└── README.md
```

## Technology Stack

**Frontend:**
- React
- CSS3
- Fetch API

**Backend:**
- Node.js
- Express.js
- PostgreSQL

**Database:**
- PostgreSQL

## Setup Instructions

### 1. Database Setup
```sql
-- Create database
CREATE DATABASE bootcamp_db;

-- Create tasks table
CREATE TABLE tasks (
  id SERIAL PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  completed BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### 2. Backend Setup
```bash
cd server
npm install express pg cors dotenv
npm start
```

### 3. Frontend Setup
```bash
cd client
npx create-react-app .
npm start
```

## API Endpoints

### Tasks
- `GET /api/tasks` - Get all tasks
- `GET /api/tasks/:id` - Get task by ID
- `POST /api/tasks` - Create new task
- `PUT /api/tasks/:id` - Update task
- `DELETE /api/tasks/:id` - Delete task

## Frontend Components

### App.js
Main component that manages state and renders the application.

### TaskForm.js
Form component for adding new tasks.

### TaskList.js
Component to display list of tasks.

### TaskItem.js
Individual task component with edit and delete options.

## Backend Files

### index.js
Main server file with Express setup and routes.

### db.js
Database connection configuration.

### routes/tasks.js
Task-related API routes.

## Features to Implement

1. **Frontend:**
   - Display list of tasks from API
   - Add new task form
   - Edit task functionality
   - Delete task functionality
   - Mark task as complete/incomplete
   - Real-time updates

2. **Backend:**
   - CRUD operations for tasks
   - Error handling
   - Input validation
   - Database queries

3. **Database:**
   - Store tasks with all details
   - Track creation and update timestamps
   - Maintain data integrity

## Testing

1. Test all CRUD operations
2. Verify form validation
3. Test error handling
4. Check database persistence
5. Test on different browsers
6. Verify responsive design

## Deployment

1. Deploy backend to Heroku or similar service
2. Deploy frontend to Netlify or Vercel
3. Configure environment variables
4. Set up database on cloud service

## Final Checklist

- [ ] All CRUD operations working
- [ ] Form validation implemented
- [ ] Error handling in place
- [ ] Database connected and working
- [ ] Frontend and backend communicating
- [ ] Responsive design implemented
- [ ] Code is clean and documented
- [ ] Application deployed

## Conclusion

By completing this project, you will have:
- Built a complete full-stack application
- Understood how frontend, backend, and database interact
- Learned to deploy applications to the web
- Gained practical experience with modern web development tools
