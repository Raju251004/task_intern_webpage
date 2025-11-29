const express = require('express');
const router = express.Router();
const Student = require('../models/Student');

// GET /api/students - list all students
router.get('/', async (req, res) => {
  try {
    const students = await Student.find().sort({ createdAt: -1 });
    res.json(students);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// POST /api/students - add new student
router.post('/', async (req, res) => {
  try {
    const { name, studentId } = req.body;
    if (!name || !studentId) return res.status(400).json({ error: 'Missing fields' });
    const exists = await Student.findOne({ studentId });
    if (exists) return res.status(400).json({ error: 'Student ID already exists' });
    const student = new Student({ name, studentId });
    await student.save();
    res.status(201).json(student);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// PUT /api/students/:id - update student
router.put('/:id', async (req, res) => {
  try {
    const { name, studentId } = req.body;
    const updated = await Student.findByIdAndUpdate(
      req.params.id,
      { name, studentId },
      { new: true, runValidators: true }
    );
    if (!updated) return res.status(404).json({ error: 'Not found' });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// DELETE /api/students/:id - remove student
router.delete('/:id', async (req, res) => {
  try {
    const removed = await Student.findByIdAndDelete(req.params.id);
    if (!removed) return res.status(404).json({ error: 'Not found' });
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
