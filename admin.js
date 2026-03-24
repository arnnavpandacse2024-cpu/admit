const express = require('express');
const router = express.Router();
const Student = require('../models/Student');
const ExamSetup = require('../models/ExamSetup');
const Settings = require('../models/Settings');
const axios = require('axios');

// Admin Login (Static for now as requested)
router.post('/login', (req, res) => {
  const { username, password } = req.body;
  if (username === process.env.ADMIN_USERNAME && password === process.env.ADMIN_PASSWORD) {
    res.json({ message: 'Login successful', token: 'mock-admin-token' });
  } else {
    res.status(400).json({ message: 'Invalid credentials' });
  }
});

// Get all applications
router.get('/applications', async (req, res) => {
  try {
    const students = await Student.find().sort({ createdAt: -1 });
    res.json(students);
  } catch (err) {
    res.status(500).send('Server error');
  }
});

// Approve/Reject application
router.post('/application-status', async (req, res) => {
  try {
    const { id, status } = req.body;
    const student = await Student.findById(id);
    if (!student) return res.status(404).json({ message: 'Student not found' });

    student.status = status;
    if (status === 'Approved') {
      student.password = `${student.regNo}@nist`;
      
      // Send SMS
      const smsMessage = `Your application is approved. Download your Admit Card. Username: ${student.regNo} Password: ${student.password}`;
      console.log('--- SENT SMS ---');
      console.log(`To: ${student.mobileNo}`);
      console.log(`Msg: ${smsMessage}`);
      console.log('----------------');

      // Actual SMS integration placeholder
      /*
      try {
        await axios.get(`https://www.fast2sms.com/dev/bulkV2?authorization=${process.env.FAST2SMS_API_KEY}&route=q&message=${encodeURIComponent(smsMessage)}&flash=0&numbers=${student.mobileNo}`);
      } catch (smsErr) {
        console.error('SMS Failed', smsErr);
      }
      */
    }

    await student.save();
    res.json({ message: `Student ${status}` });
  } catch (err) {
    res.status(500).send('Server error');
  }
});

// Exam Setup
router.post('/exam-setup', async (req, res) => {
  try {
    let setup = await ExamSetup.findOne();
    if (setup) {
      Object.assign(setup, req.body);
      setup.updatedAt = Date.now();
    } else {
      setup = new ExamSetup(req.body);
    }
    await setup.save();
    res.json({ message: 'Exam Setup Saved Successfully' });
  } catch (err) {
    res.status(500).send('Server error');
  }
});

router.get('/exam-setup', async (req, res) => {
  try {
    const setup = await ExamSetup.findOne();
    res.json(setup || {});
  } catch (err) {
    res.status(500).send('Server error');
  }
});

// Booking Control
router.get('/settings', async (req, res) => {
  try {
    let settings = await Settings.findOne();
    if (!settings) {
      settings = new Settings({ bookingEnabled: true });
      await settings.save();
    }
    res.json(settings);
  } catch (err) {
    res.status(500).send('Server error');
  }
});

router.post('/settings/toggle', async (req, res) => {
  try {
    const settings = await Settings.findOne();
    settings.bookingEnabled = !settings.bookingEnabled;
    await settings.save();
    res.json(settings);
  } catch (err) {
    res.status(500).send('Server error');
  }
});

module.exports = router;
