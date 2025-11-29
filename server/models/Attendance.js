const mongoose = require('mongoose');

const AttendanceSchema = new mongoose.Schema({
  studentId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Student', 
    required: true 
  },
  date: { 
    type: Date, 
    required: true,
    default: () => new Date(new Date().setHours(0, 0, 0, 0))
  },
  status: { 
    type: String, 
    enum: ['present', 'absent', 'leave'],
    required: true 
  },
  remarks: { 
    type: String, 
    default: '' 
  },
  createdAt: { 
    type: Date, 
    default: Date.now 
  }
});

// Ensure one entry per student per day
AttendanceSchema.index({ studentId: 1, date: 1 }, { unique: true });

module.exports = mongoose.model('Attendance', AttendanceSchema);
