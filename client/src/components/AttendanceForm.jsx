import { useState, useEffect } from 'react';
import { studentAPI, attendanceAPI } from '../api/client';
import '../styles/AttendanceForm.css';

export default function AttendanceForm() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [formData, setFormData] = useState({
    studentId: '',
    date: new Date().toISOString().split('T')[0],
    status: 'present',
    remarks: ''
  });

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      setLoading(true);
      const data = await studentAPI.getAll();
      setStudents(data);
    } catch (err) {
      setError('Failed to fetch students: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.studentId || !formData.date || !formData.status) {
      setError('Please fill all required fields');
      return;
    }

    try {
      setError('');
      setSuccess('');
      await attendanceAPI.create({
        studentId: formData.studentId,
        date: formData.date,
        status: formData.status,
        remarks: formData.remarks
      });
      
      setSuccess('Attendance marked successfully!');
      setFormData({
        studentId: '',
        date: new Date().toISOString().split('T')[0],
        status: 'present',
        remarks: ''
      });
      
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError('Error marking attendance: ' + err.message);
    }
  };

  return (
    <div className="attendance-form">
      <h2>Mark Attendance</h2>
      
      {error && <div className="error-message">{error}</div>}
      {success && <div className="success-message">{success}</div>}
      
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Select Student:</label>
          <select
            value={formData.studentId}
            onChange={(e) => setFormData({ ...formData, studentId: e.target.value })}
            required
          >
            <option value="">-- Choose a student --</option>
            {students.map(student => (
              <option key={student._id} value={student._id}>
                {student.name} ({student.studentId})
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>Date:</label>
          <input
            type="date"
            value={formData.date}
            onChange={(e) => setFormData({ ...formData, date: e.target.value })}
            required
          />
        </div>

        <div className="form-group">
          <label>Status:</label>
          <select
            value={formData.status}
            onChange={(e) => setFormData({ ...formData, status: e.target.value })}
            required
          >
            <option value="present">Present</option>
            <option value="absent">Absent</option>
            <option value="leave">Leave</option>
          </select>
        </div>

        <div className="form-group">
          <label>Remarks (Optional):</label>
          <textarea
            value={formData.remarks}
            onChange={(e) => setFormData({ ...formData, remarks: e.target.value })}
            placeholder="Add any notes..."
            rows="3"
          />
        </div>

        <button type="submit" className="btn-primary" disabled={loading}>
          {loading ? 'Marking...' : 'Mark Attendance'}
        </button>
      </form>
    </div>
  );
}
