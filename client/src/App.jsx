import { useState } from 'react'
import './App.css'
import Navigation from './components/Navigation'
import StudentList from './components/StudentList'
import AttendanceForm from './components/AttendanceForm'
import AttendanceReport from './components/AttendanceReport'

function App() {
  const [activePage, setActivePage] = useState('students')

  return (
    <div className="app">
      <Navigation activePage={activePage} onNavigate={setActivePage} />
      <main className="app-content">
        {activePage === 'students' && <StudentList />}
        {activePage === 'attendance' && <AttendanceForm />}
        {activePage === 'report' && <AttendanceReport />}
      </main>
      <footer className="app-footer">
        <p>&copy; 2025 Attendance Management System. All rights reserved.</p>
      </footer>
    </div>
  )
}

export default App
