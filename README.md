# 📝 To-Do List Backend API

## 📌 Overview

This is a RESTful To-Do List backend application built using Node.js, Express, and MongoDB.
It allows users to create, manage, update, and delete tasks efficiently.

---

## ⚙️ Tech Stack

* Node.js
* Express.js
* MongoDB
* Mongoose

---

## 🚀 Setup Instructions

### 1. Clone the repository

```bash
git clone <your-repo-link>
cd todo-app
```

### 2. Install dependencies

```bash
npm install
```

### 3. Create `.env` file

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/todo-app
```

### 4. Run the server

```bash
npm run dev
```

Server will run on:

```
http://localhost:5000
```

---

## 🌐 API Endpoints

| Method | Route                   | Description            |
| ------ | ----------------------- | ---------------------- |
| POST   | /api/tasks              | Create a new task      |
| GET    | /api/tasks              | Get all tasks          |
| GET    | /api/tasks/:id          | Get a single task      |
| PUT    | /api/tasks/:id          | Update task            |
| DELETE | /api/tasks/:id          | Delete task            |
| PATCH  | /api/tasks/:id/complete | Mark task as completed |

---

## 📥 Example Request

### Create Task

```json
{
  "title": "Complete assignment",
  "description": "Finish backend project",
  "category": "Study"
}
```

---

## 📤 Example Response

```json
{
  "success": true,
  "data": {
    "_id": "12345",
    "title": "Complete assignment",
    "completed": false
  }
}
```

---

## 🧱 Project Structure

```
src/
 ├── config/        # Database connection
 ├── models/        # Mongoose schemas
 ├── controllers/   # Business logic
 ├── routes/        # API routes
 └── app.js         # Express app setup
```

---

## ⚠️ Validation Rules

* Title is required and must not be empty
* Title must be at least 3 characters
* Due date must be in the future
* Cannot mark a task as completed if already completed

---

## 🧠 Design Decisions

* Used Mongoose for schema validation and data modeling
* Implemented MVC architecture for better code organization
* Added indexes to improve query performance
* Business logic (like marking task complete) handled in model methods

---

## ⭐ Bonus Features

* Due date support
* Task categorization
* Filtering by category and completion status
* Search functionality using text indexing

---

## 📌 Conclusion

This project demonstrates backend development skills including REST API design, database integration, validation, and clean architecture.
