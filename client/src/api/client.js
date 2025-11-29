const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export const apiCall = async (endpoint, options = {}) => {
  const url = `${API_BASE_URL}${endpoint}`;
  
  const config = {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers
    },
    ...options
  };

  const response = await fetch(url, config);
  
  if (!response.ok) {
    const error = await response.json().catch(() => ({ error: 'Unknown error' }));
    throw new Error(error.error || `HTTP ${response.status}`);
  }

  return response.json();
};

// Students API
export const studentAPI = {
  getAll: () => apiCall('/students'),
  create: (data) => apiCall('/students', {
    method: 'POST',
    body: JSON.stringify(data)
  }),
  update: (id, data) => apiCall(`/students/${id}`, {
    method: 'PUT',
    body: JSON.stringify(data)
  }),
  delete: (id) => apiCall(`/students/${id}`, {
    method: 'DELETE'
  })
};

// Attendance API
export const attendanceAPI = {
  getAll: (filters = {}) => {
    const params = new URLSearchParams();
    if (filters.studentId) params.append('studentId', filters.studentId);
    if (filters.date) params.append('date', filters.date);
    if (filters.status) params.append('status', filters.status);
    if (filters.startDate) params.append('startDate', filters.startDate);
    if (filters.endDate) params.append('endDate', filters.endDate);
    
    return apiCall(`/attendance${params.toString() ? '?' + params.toString() : ''}`);
  },
  
  create: (data) => apiCall('/attendance', {
    method: 'POST',
    body: JSON.stringify(data)
  }),
  
  update: (id, data) => apiCall(`/attendance/${id}`, {
    method: 'PUT',
    body: JSON.stringify(data)
  }),
  
  delete: (id) => apiCall(`/attendance/${id}`, {
    method: 'DELETE'
  }),
  
  getReport: (startDate, endDate, studentId = null) => {
    const params = new URLSearchParams({
      startDate,
      endDate
    });
    if (studentId) params.append('studentId', studentId);
    return apiCall(`/attendance/report/summary?${params.toString()}`);
  }
};
