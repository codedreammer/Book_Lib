# LibriSync - Full-Stack Book Library

This project is a modern Book Library application built with **React, Node.js, Express, and MongoDB**.

## 🚀 How to Run the Application

### 1. Start the Backend
Open a terminal in the `backend` folder:
```bash
cd backend
npm install
npm run dev
```
*Note: If no MongoDB URI is provided in `.env`, it will automatically fallback to **in-memory storage**.*

### 2. Start the Frontend
Open a **new** terminal in the `frontend` folder:
```bash
cd frontend
npm install
npm run dev
```

## 🏗️ Folder Structure

```text
Book_Library/
├── backend/
│   ├── controllers/    # Request logic
│   ├── models/         # Database schemas
│   ├── routes/         # API endpoints
│   ├── .env           # Configuration
│   └── server.js      # Entry point
└── frontend/
    ├── src/
    │   ├── components/ # Reusable UI components
    │   ├── App.jsx     # Main logic & Routing
    │   ├── index.css   # Modern Design System
    │   └── main.jsx    # Entry point
    └── package.json
```

## ✨ Features
- **Live Search**: Debounced search using OpenLibrary API.
- **Cart Management**: Add/remove books with persistent localStorage.
- **Custom Library**: Add your own books through the dashboard.
- **Responsive UI**: Premium look with glassmorphism and animations.
- **Hybrid Storage**: Combines global API data with your local database.
