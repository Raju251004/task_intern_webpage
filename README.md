# Student Attendance App (Minimal)

This is a minimal full‑stack student attendance application built with:

- Backend: Node.js + Express + MongoDB (Mongoose)
- Frontend: React (Vite)

Features: add student (name + ID), list students, update, delete.

Setup
1. Install Node.js (v16+ recommended).
2. Start MongoDB locally or use MongoDB Atlas and get a connection string.

Server
```powershell
cd server
npm install
# create a .env with MONGO_URI if using remote DB
npm run dev
```

Client
```powershell
cd client
npm install
npm run dev
```

Open `http://localhost:3000` for the client. The client expects the API at `http://localhost:5000` by default.
