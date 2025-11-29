# 📚 Attendance Management System

A full-stack student attendance management application built with React, Node.js, Express, and MongoDB. Features student management, attendance marking, and comprehensive reporting.

## ✨ Features

- **👥 Student Management**: Add, edit, delete, and view students
- **✓ Attendance Marking**: Mark attendance (Present, Absent, Leave) with optional remarks
- **📊 Reports & Analytics**: Generate attendance reports by date range with CSV export
- **📈 Attendance Summary**: View attendance statistics per student
- **🎯 Responsive Design**: Works on desktop, tablet, and mobile
- **🔒 Data Persistence**: All data stored in MongoDB Atlas

## 🛠 Tech Stack

**Frontend:**
- React 19.2
- Vite (build tool)
- CSS3 with responsive design

**Backend:**
- Node.js + Express.js
- MongoDB with Mongoose
- CORS enabled for production

**Deployment:**
- Vercel (recommended)
- Supports MongoDB Atlas

## 📋 Prerequisites

- Node.js v16+ ([Download](https://nodejs.org))
- MongoDB Atlas account ([Sign up free](https://www.mongodb.com/cloud/atlas))
- Git (optional, for version control)

## 🚀 Quick Start

### 1. Clone/Setup Project

```bash
cd task_inteern
```

### 2. Setup Backend

```bash
cd server
npm install
```

Create `.env` file in `server/` directory:
```env
PORT=5000
MONGO_URI=mongodb+srv://your_username:your_password@cluster.mongodb.net/attendance?retryWrites=true&w=majority
CLIENT_URL=http://localhost:3000
```

Start the backend:
```bash
npm run dev
```

Server runs on `http://localhost:5000`

### 3. Setup Frontend

In a new terminal:
```bash
cd client
npm install
```

Create `.env.local` file in `client/` directory:
```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:
```bash
npm run dev
```

Client runs on `http://localhost:3000`

## 📖 Usage

### Managing Students
1. Navigate to "👥 Students" tab
2. Enter student name and ID
3. Click "Add Student"
4. Edit or delete as needed

### Marking Attendance
1. Go to "✓ Mark Attendance" tab
2. Select a student
3. Choose date and status (Present/Absent/Leave)
4. Add optional remarks
5. Click "Mark Attendance"

### Viewing Reports
1. Navigate to "📊 Report" tab
2. Select start and end dates
3. Click "Generate Report"
4. View statistics or download CSV

## 📁 Project Structure

```
attendance-system/
├── server/                 # Backend (Node.js/Express)
│   ├── models/
│   │   ├── Student.js      # Student schema
│   │   └── Attendance.js   # Attendance schema
│   ├── routes/
│   │   ├── students.js     # Student endpoints
│   │   └── attendance.js   # Attendance endpoints
│   ├── index.js            # Main server file
│   ├── .env.example        # Environment template
│   └── package.json
│
├── client/                 # Frontend (React/Vite)
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navigation.jsx
│   │   │   ├── StudentList.jsx
│   │   │   ├── AttendanceForm.jsx
│   │   │   └── AttendanceReport.jsx
│   │   ├── styles/
│   │   │   ├── Navigation.css
│   │   │   ├── StudentList.css
│   │   │   ├── AttendanceForm.css
│   │   │   └── AttendanceReport.css
│   │   ├── api/
│   │   │   └── client.js   # API client
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   ├── vite.config.js
│   ├── .env.local
│   └── package.json
│
├── vercel.json             # Vercel deployment config
├── .vercelignore           # Files to ignore on Vercel
├── DEPLOYMENT.md           # Deployment guide
└── README.md               # This file
```

## 🔌 API Endpoints

### Students API
- `GET /api/students` - Get all students
- `POST /api/students` - Create student
- `PUT /api/students/:id` - Update student
- `DELETE /api/students/:id` - Delete student

### Attendance API
- `GET /api/attendance` - Get attendance records (with filters)
- `POST /api/attendance` - Mark attendance
- `PUT /api/attendance/:id` - Update attendance
- `DELETE /api/attendance/:id` - Delete attendance
- `GET /api/attendance/report/summary` - Get summary report

## 🌐 Environment Variables

### Server (.env)
```env
PORT=5000
MONGO_URI=mongodb+srv://user:pass@cluster.mongodb.net/attendance
CLIENT_URL=http://localhost:3000
```

### Client (.env.local)
```env
VITE_API_URL=http://localhost:5000/api
```

## 🚢 Deploy to Vercel

See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed instructions.

Quick steps:
1. Push code to GitHub
2. Connect GitHub repo to Vercel
3. Add environment variables
4. Deploy automatically

[Read Full Deployment Guide](./DEPLOYMENT.md)

## 🔧 Development

### Install Dependencies
```bash
# Backend
cd server && npm install

# Frontend
cd client && npm install
```

### Run Development Servers
```bash
# Terminal 1: Backend
cd server && npm run dev

# Terminal 2: Frontend
cd client && npm run dev
```

### Build for Production
```bash
# Frontend
cd client && npm run build

# Backend is ready as-is
```

## 📊 Features in Detail

### Student Management
- Unique student ID enforcement
- Edit existing students
- Bulk delete operations
- Search functionality (can be added)

### Attendance System
- Date-based attendance marking
- Three status options: Present, Absent, Leave
- Remarks field for notes
- One entry per student per day (auto-update)

### Reporting
- Date range filtering
- CSV export functionality
- Attendance percentage calculation
- Student-wise summaries

## 🐛 Troubleshooting

### Backend Connection Issues
```bash
# Check if MongoDB URI is correct
# Verify IP whitelist in MongoDB Atlas
# Ensure database user has correct permissions
```

### Frontend API Errors
```bash
# Check VITE_API_URL in .env.local
# Verify backend is running
# Check browser console for CORS errors
```

### Port Already in Use
```bash
# Backend (change PORT in .env)
# Frontend (Vite uses 5173 by default, 3000 if available)
```

## 🔒 Security Notes

- Never commit `.env` files
- Use strong MongoDB passwords
- Enable IP whitelist in MongoDB Atlas
- Keep dependencies updated
- Use HTTPS in production

## 📝 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit pull requests.

## 📞 Support

For issues or questions:
1. Check [DEPLOYMENT.md](./DEPLOYMENT.md) for deployment help
2. Review the troubleshooting section
3. Check MongoDB Atlas documentation
4. Review Express.js and React documentation

## 🎯 Future Enhancements

- [ ] User authentication & roles
- [ ] Class/Section management
- [ ] Email notifications
- [ ] Attendance trends visualization
- [ ] Mobile app version
- [ ] SMS alerts for absent students
- [ ] Integration with calendar
- [ ] Advanced filtering & search

---

**Version:** 1.0.0  
**Last Updated:** November 2025  
**Built with ❤️ for educational management**
