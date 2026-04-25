const express = require('express');
const router = express.Router();

// ── In-memory data store ───────────────────────────────────────────────────────
let students = [
  {
    id: 1,
    fullName: 'Aisha Kamara',
    email: 'aisha.kamara@eduregister.com',
    studentNumber: 'STU-2024-001',
    program: 'Computer Science',
    yearOfStudy: 'Year 2',
    status: 'Enrolled',
  },
  {
    id: 2,
    fullName: 'Brian Mensah',
    email: 'brian.mensah@eduregister.com',
    studentNumber: 'STU-2024-002',
    program: 'Information Technology',
    yearOfStudy: 'Year 3',
    status: 'Pending',
  },
  {
    id: 3,
    fullName: 'Clara Johnson',
    email: 'clara.johnson@eduregister.com',
    studentNumber: 'STU-2024-003',
    program: 'Cybersecurity',
    yearOfStudy: 'Year 1',
    status: 'Enrolled',
  },
  {
    id: 4,
    fullName: 'David Asante',
    email: 'david.asante@eduregister.com',
    studentNumber: 'STU-2024-004',
    program: 'Software Engineering',
    yearOfStudy: 'Year 4',
    status: 'Enrolled',
  },
  {
    id: 5,
    fullName: 'Eva Nkrumah',
    email: 'eva.nkrumah@eduregister.com',
    studentNumber: 'STU-2024-005',
    program: 'Data Science',
    yearOfStudy: 'Year 2',
    status: 'Inactive',
  },
];

let nextId = 6;

// ── Helper – validate student payload ─────────────────────────────────────────
function validateStudent(body, requireAll = true) {
  const ALLOWED_STATUSES = ['Enrolled', 'Pending', 'Inactive'];
  const ALLOWED_YEARS    = ['Year 1', 'Year 2', 'Year 3', 'Year 4'];
  const errors = [];

  if (requireAll || body.fullName !== undefined) {
    if (!body.fullName || typeof body.fullName !== 'string' || body.fullName.trim().length < 2) {
      errors.push('fullName must be at least 2 characters.');
    }
  }

  if (requireAll || body.email !== undefined) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!body.email || !emailRegex.test(body.email)) {
      errors.push('A valid email address is required.');
    }
  }

  if (requireAll || body.studentNumber !== undefined) {
    if (!body.studentNumber || typeof body.studentNumber !== 'string' || body.studentNumber.trim().length < 3) {
      errors.push('studentNumber must be at least 3 characters.');
    }
  }

  if (requireAll || body.program !== undefined) {
    if (!body.program || typeof body.program !== 'string' || body.program.trim().length < 2) {
      errors.push('program must be at least 2 characters.');
    }
  }

  if (requireAll || body.yearOfStudy !== undefined) {
    if (!ALLOWED_YEARS.includes(body.yearOfStudy)) {
      errors.push(`yearOfStudy must be one of: ${ALLOWED_YEARS.join(', ')}.`);
    }
  }

  if (requireAll || body.status !== undefined) {
    if (!ALLOWED_STATUSES.includes(body.status)) {
      errors.push(`status must be one of: ${ALLOWED_STATUSES.join(', ')}.`);
    }
  }

  return errors;
}

// ── GET /api/students ──────────────────────────────────────────────────────────
// Returns all students. Supports ?status= and ?program= query filters.
router.get('/', (req, res) => {
  let result = [...students];

  if (req.query.status) {
    result = result.filter(
      (s) => s.status.toLowerCase() === req.query.status.toLowerCase()
    );
  }

  if (req.query.program) {
    result = result.filter((s) =>
      s.program.toLowerCase().includes(req.query.program.toLowerCase())
    );
  }

  res.json({
    success: true,
    count: result.length,
    data: result,
  });
});

// ── POST /api/students ─────────────────────────────────────────────────────────
// Creates a new student record.
router.post('/', (req, res) => {
  const errors = validateStudent(req.body, true);
  if (errors.length > 0) {
    return res.status(400).json({ success: false, errors });
  }

  // Check for duplicate studentNumber
  const duplicate = students.find(
    (s) => s.studentNumber.toLowerCase() === req.body.studentNumber.trim().toLowerCase()
  );
  if (duplicate) {
    return res.status(409).json({
      success: false,
      message: `Student number '${req.body.studentNumber}' already exists.`,
    });
  }

  const newStudent = {
    id: nextId++,
    fullName:      req.body.fullName.trim(),
    email:         req.body.email.trim().toLowerCase(),
    studentNumber: req.body.studentNumber.trim(),
    program:       req.body.program.trim(),
    yearOfStudy:   req.body.yearOfStudy,
    status:        req.body.status,
  };

  students.push(newStudent);

  res.status(201).json({
    success: true,
    message: 'Student created successfully.',
    data: newStudent,
  });
});

// ── GET /api/students/:id ──────────────────────────────────────────────────────
// Returns a single student by ID.
router.get('/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);

  if (isNaN(id)) {
    return res.status(400).json({ success: false, message: 'Invalid student ID.' });
  }

  const student = students.find((s) => s.id === id);

  if (!student) {
    return res.status(404).json({ success: false, message: `Student with ID ${id} not found.` });
  }

  res.json({ success: true, data: student });
});

// ── PUT /api/students/:id ──────────────────────────────────────────────────────
// Updates an existing student (full or partial update).
router.put('/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);

  if (isNaN(id)) {
    return res.status(400).json({ success: false, message: 'Invalid student ID.' });
  }

  const index = students.findIndex((s) => s.id === id);

  if (index === -1) {
    return res.status(404).json({ success: false, message: `Student with ID ${id} not found.` });
  }

  // Partial validation – only validate provided fields
  const errors = validateStudent(req.body, false);
  if (errors.length > 0) {
    return res.status(400).json({ success: false, errors });
  }

  // Check studentNumber uniqueness if it is being changed
  if (
    req.body.studentNumber &&
    req.body.studentNumber.trim().toLowerCase() !==
      students[index].studentNumber.toLowerCase()
  ) {
    const duplicate = students.find(
      (s) =>
        s.studentNumber.toLowerCase() === req.body.studentNumber.trim().toLowerCase()
    );
    if (duplicate) {
      return res.status(409).json({
        success: false,
        message: `Student number '${req.body.studentNumber}' already exists.`,
      });
    }
  }

  const updatedStudent = {
    ...students[index],
    ...(req.body.fullName      && { fullName: req.body.fullName.trim() }),
    ...(req.body.email         && { email: req.body.email.trim().toLowerCase() }),
    ...(req.body.studentNumber && { studentNumber: req.body.studentNumber.trim() }),
    ...(req.body.program       && { program: req.body.program.trim() }),
    ...(req.body.yearOfStudy   && { yearOfStudy: req.body.yearOfStudy }),
    ...(req.body.status        && { status: req.body.status }),
  };

  students[index] = updatedStudent;

  res.json({
    success: true,
    message: 'Student updated successfully.',
    data: updatedStudent,
  });
});

// ── DELETE /api/students/:id ───────────────────────────────────────────────────
// Deletes a student by ID.
router.delete('/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);

  if (isNaN(id)) {
    return res.status(400).json({ success: false, message: 'Invalid student ID.' });
  }

  const index = students.findIndex((s) => s.id === id);

  if (index === -1) {
    return res.status(404).json({ success: false, message: `Student with ID ${id} not found.` });
  }

  const deleted = students.splice(index, 1)[0];

  res.json({
    success: true,
    message: `Student '${deleted.fullName}' deleted successfully.`,
    data: deleted,
  });
});

module.exports = router;
