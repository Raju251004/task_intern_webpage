import '../styles/Navigation.css';

export default function Navigation({ activePage, onNavigate }) {
  return (
    <nav className="navigation">
      <div className="nav-container">
        <div className="nav-brand">
          <h1>📚 Attendance System</h1>
        </div>
        <div className="nav-links">
          <button 
            className={`nav-link ${activePage === 'students' ? 'active' : ''}`}
            onClick={() => onNavigate('students')}
            title="Manage students"
          >
            👥 Students
          </button>
          <button 
            className={`nav-link ${activePage === 'attendance' ? 'active' : ''}`}
            onClick={() => onNavigate('attendance')}
            title="Mark daily attendance"
          >
            ✓ Attendance
          </button>
          <button 
            className={`nav-link ${activePage === 'report' ? 'active' : ''}`}
            onClick={() => onNavigate('report')}
            title="View attendance reports"
          >
            📊 Report
          </button>
        </div>
      </div>
    </nav>
  );
}
