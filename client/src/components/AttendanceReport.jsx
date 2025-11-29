import { useState } from 'react';
import { attendanceAPI } from '../api/client';
import '../styles/AttendanceReport.css';

export default function AttendanceReport() {
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleGenerateReport = async (e) => {
    e.preventDefault();
    
    if (!startDate || !endDate) {
      setError('Please select both start and end dates');
      return;
    }

    if (new Date(startDate) > new Date(endDate)) {
      setError('Start date must be before end date');
      return;
    }

    try {
      setError('');
      setLoading(true);
      const data = await attendanceAPI.getReport(startDate, endDate);
      setReport(data);
    } catch (err) {
      setError('Error generating report: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDownloadCSV = () => {
    if (!report || report.length === 0) return;

    const headers = ['Name', 'Student ID', 'Present', 'Absent', 'Leave', 'Total'];
    const rows = report.map(item => [
      item.name,
      item.studentId,
      item.present,
      item.absent,
      item.leave,
      item.total
    ]);

    const csv = [
      headers.join(','),
      ...rows.map(row => row.join(','))
    ].join('\n');

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `attendance_report_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const getAttendancePercentage = (item) => {
    if (item.total === 0) return 0;
    return ((item.present / item.total) * 100).toFixed(2);
  };

  return (
    <div className="attendance-report">
      <h2>Attendance Report</h2>
      
      {error && <div className="error-message">{error}</div>}
      
      <form onSubmit={handleGenerateReport} className="report-form">
        <div className="form-group">
          <label>Start Date:</label>
          <input
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label>End Date:</label>
          <input
            type="date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            required
          />
        </div>

        <button type="submit" className="btn-primary" disabled={loading}>
          {loading ? 'Generating...' : 'Generate Report'}
        </button>
      </form>

      {report && report.length > 0 && (
        <div className="report-container">
          <button onClick={handleDownloadCSV} className="btn-secondary">
            📥 Download as CSV
          </button>
          
          <table className="report-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Student ID</th>
                <th>Present</th>
                <th>Absent</th>
                <th>Leave</th>
                <th>Total</th>
                <th>Attendance %</th>
              </tr>
            </thead>
            <tbody>
              {report.map((item, idx) => (
                <tr key={idx}>
                  <td>{item.name}</td>
                  <td>{item.studentId}</td>
                  <td className="present">{item.present}</td>
                  <td className="absent">{item.absent}</td>
                  <td className="leave">{item.leave}</td>
                  <td>{item.total}</td>
                  <td>
                    <span className={`percentage ${getAttendancePercentage(item) >= 75 ? 'good' : 'warning'}`}>
                      {getAttendancePercentage(item)}%
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {report && report.length === 0 && (
        <p className="no-data">No attendance records found for the selected date range</p>
      )}
    </div>
  );
}
