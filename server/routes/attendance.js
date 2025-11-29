const express = require('express');
const router = express.Router();
const Attendance = require('../models/Attendance');
const Student = require('../models/Student');

// POST /attendance - Mark attendance for a student
router.post('/', async (req, res) => {
  try {
    const { studentId, date, status, remarks } = req.body;
    
    if (!studentId || !date || !status) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    if (!['present', 'absent', 'leave'].includes(status)) {
      return res.status(400).json({ error: 'Invalid status' });
    }

    const student = await Student.findById(studentId);
    if (!student) {
      return res.status(404).json({ error: 'Student not found' });
    }

    const attendanceDate = new Date(date);
    attendanceDate.setHours(0, 0, 0, 0);

    let attendance = await Attendance.findOne({ 
      studentId, 
      date: attendanceDate 
    });

    if (attendance) {
      attendance.status = status;
      attendance.remarks = remarks || '';
      await attendance.save();
    } else {
      attendance = new Attendance({
        studentId,
        date: attendanceDate,
        status,
        remarks: remarks || ''
      });
      await attendance.save();
    }

    await attendance.populate('studentId', 'name studentId');
    res.status(201).json(attendance);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// GET /attendance - Get all attendance records with filters
router.get('/', async (req, res) => {
  try {
    const { studentId, date, status, startDate, endDate } = req.query;
    let query = {};

    if (studentId) query.studentId = studentId;
    if (status) query.status = status;

    if (date) {
      const d = new Date(date);
      d.setHours(0, 0, 0, 0);
      query.date = d;
    }

    if (startDate && endDate) {
      const start = new Date(startDate);
      const end = new Date(endDate);
      start.setHours(0, 0, 0, 0);
      end.setHours(23, 59, 59, 999);
      query.date = { $gte: start, $lte: end };
    }

    const records = await Attendance.find(query)
      .populate('studentId', 'name studentId')
      .sort({ date: -1, createdAt: -1 });

    res.json(records);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// GET /attendance/:id - Get attendance record by ID
router.get('/:id', async (req, res) => {
  try {
    const record = await Attendance.findById(req.params.id)
      .populate('studentId', 'name studentId');
    
    if (!record) return res.status(404).json({ error: 'Not found' });
    res.json(record);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// PUT /attendance/:id - Update attendance record
router.put('/:id', async (req, res) => {
  try {
    const { status, remarks } = req.body;
    
    if (status && !['present', 'absent', 'leave'].includes(status)) {
      return res.status(400).json({ error: 'Invalid status' });
    }

    const updated = await Attendance.findByIdAndUpdate(
      req.params.id,
      { status, remarks },
      { new: true, runValidators: true }
    ).populate('studentId', 'name studentId');

    if (!updated) return res.status(404).json({ error: 'Not found' });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// DELETE /attendance/:id - Delete attendance record
router.delete('/:id', async (req, res) => {
  try {
    const removed = await Attendance.findByIdAndDelete(req.params.id);
    if (!removed) return res.status(404).json({ error: 'Not found' });
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// GET /attendance/report/summary - Get attendance summary for a date range
router.get('/report/summary', async (req, res) => {
  try {
    const { startDate, endDate, studentId } = req.query;
    
    if (!startDate || !endDate) {
      return res.status(400).json({ error: 'startDate and endDate required' });
    }

    const start = new Date(startDate);
    const end = new Date(endDate);
    start.setHours(0, 0, 0, 0);
    end.setHours(23, 59, 59, 999);

    let query = { date: { $gte: start, $lte: end } };
    if (studentId) query.studentId = studentId;

    const records = await Attendance.find(query).populate('studentId', 'name studentId');

    // Group by student
    const summary = {};
    records.forEach(record => {
      const sId = record.studentId._id.toString();
      if (!summary[sId]) {
        summary[sId] = {
          studentId: record.studentId._id,
          name: record.studentId.name,
          present: 0,
          absent: 0,
          leave: 0,
          total: 0
        };
      }
      summary[sId][record.status]++;
      summary[sId].total++;
    });

    res.json(Object.values(summary));
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
