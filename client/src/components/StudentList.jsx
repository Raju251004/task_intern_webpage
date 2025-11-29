import { useState, useEffect } from 'react';
import { studentAPI } from '../api/client';
import '../styles/StudentList.css';

export default function StudentList() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({ name: '', studentId: '' });
  const [editing, setEditing] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      setLoading(true);
      setError('');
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
    
    if (!formData.name || !formData.studentId) {
      setError('Please fill all fields');
      return;
    }

    try {
      setError('');
      setSubmitting(true);
      if (editing) {
        await studentAPI.update(editing._id, formData);
      } else {
        await studentAPI.create(formData);
      }
      setFormData({ name: '', studentId: '' });
      setEditing(null);
      await fetchStudents();
    } catch (err) {
      setError('Error saving student: ' + err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleEdit = (student) => {
    setEditing(student);
    setFormData({ name: student.name, studentId: student.studentId });
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this student?')) return;
    
    try {
      setError('');
      await studentAPI.delete(id);
      await fetchStudents();
    } catch (err) {
      setError('Error deleting student: ' + err.message);
    }
  };

  const handleCancel = () => {
    setEditing(null);
    setFormData({ name: '', studentId: '' });
    setError('');
  };

  return (
    <div className="student-list">
      <h2>👥 Student Management</h2>
      
      {error && <div className="error-message">⚠️ {error}</div>}
      
      <form onSubmit={handleSubmit} className="student-form">
        <div className="form-group">
          <label htmlFor="name">Student Name:</label>
          <input
            id="name"
            type="text"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="Enter student name"
            autoComplete="off"
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="studentId">Student ID:</label>
          <input
            id="studentId"
            type="text"
            value={formData.studentId}
            onChange={(e) => setFormData({ ...formData, studentId: e.target.value })}
            placeholder="Enter student ID"
            autoComplete="off"
          />
        </div>
        
        <div className="form-actions">
          <button type="submit" className="btn-primary" disabled={submitting}>
            {submitting ? '⏳ Saving...' : editing ? '✏️ Update Student' : '➕ Add Student'}
          </button>
          {editing && (
            <button type="button" onClick={handleCancel} className="btn-secondary">
              ✕ Cancel
            </button>
          )}
        </div>
      </form>

      {loading ? (
        <div className="loading-state">
          <div className="spinner"></div>
          <p>Loading students...</p>
        </div>
      ) : (
        <div className="table-responsive">
          <table className="students-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Student ID</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {students.length === 0 ? (
                <tr>
                  <td colSpan="3" className="text-center">📭 No students found. Add one to get started!</td>
                </tr>
              ) : (
                students.map(student => (
                  <tr key={student._id}>
                    <td>{student.name}</td>
                    <td>{student.studentId}</td>
                    <td className="actions">
                      <button 
                        onClick={() => handleEdit(student)}
                        className="btn-small btn-edit"
                        title="Edit this student"
                      >
                        Edit
                      </button>
                      <button 
                        onClick={() => handleDelete(student._id)}
                        className="btn-small btn-delete"
                        title="Delete this student"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
