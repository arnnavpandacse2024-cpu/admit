const express = require('express');
const router = express.Router();
const Student = require('../models/Student');
const Settings = require('../models/Settings');

// @route   POST api/students/book
// @desc    Book an admit card
router.post('/book', async (req, res) => {
  try {
    const settings = await Settings.findOne();
    if (settings && !settings.bookingEnabled) {
      return res.status(400).json({ message: 'Booking is currently closed by admin.' });
    }

    const { name, rollNo, regNo, mobileNo } = req.body;
    
    // Simple validation
    if (!name || !rollNo || !regNo || !mobileNo) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    const newStudent = new Student({
      name,
      rollNo,
      regNo,
      mobileNo,
      status: 'Pending'
    });

    await newStudent.save();
    res.json({ message: 'Application Submitted Successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
});

// @route   POST api/students/login
// @desc    Student login for download
router.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body;
    const student = await Student.findOne({ regNo: username, password });
    
    if (!student) {
      return res.status(400).json({ message: 'Invalid Credentials' });
    }

    if (student.status !== 'Approved') {
      return res.status(400).json({ message: 'Your application is not approved yet.' });
    }

    res.json(student);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
});

module.exports = router;
