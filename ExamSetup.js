const mongoose = require('mongoose');

const examSetupSchema = new mongoose.Schema({
  universityName: { type: String, default: 'NIST UNIVERSITY' },
  semester: { type: String },
  program: { type: String },
  centre: { type: String },
  reportingTime: { type: String },
  exams: [
    {
      subjectName: { type: String },
      subjectCode: { type: String },
      examDate: { type: String },
      examTime: { type: String }
    }
  ],
  updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('ExamSetup', examSetupSchema);
