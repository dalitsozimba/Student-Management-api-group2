const express = require('express');
const cors = require('cors');
const studentsRouter = require('./routes/students');

const app = express();
const PORT = process.env.PORT || 3000;

// ── Middleware ─────────────────────────────────────────────────────────────────
app.use(cors());
app.use(express.json());

// ── Routes ─────────────────────────────────────────────────────────────────────
app.use('/api/students', studentsRouter);

// ── Root health-check ──────────────────────────────────────────────────────────
app.get('/', (req, res) => {
  res.json({
    message: 'EduRegister API – Group 2',
    version: '1.0.0',
    endpoints: {
      'GET    /api/students':         'Retrieve all students',
      'POST   /api/students':         'Create a new student',
      'GET    /api/students/:id':     'Retrieve a single student',
      'PUT    /api/students/:id':     'Update a student',
      'DELETE /api/students/:id':     'Delete a student',
    },
  });
});

// ── 404 handler ────────────────────────────────────────────────────────────────
app.use((req, res) => {
  res.status(404).json({ success: false, message: 'Route not found.' });
});

// ── Start server ───────────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`EduRegister API is running on http://localhost:${PORT}`);
});

module.exports = app;
