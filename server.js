/**
 * @fileoverview A simulated backend API for a student results portal.
 * This file demonstrates how to set up a server using Node.js and Express,
 * handle POST and GET requests, and serve data from an in-memory database.
 */

// Import the Express and CORS libraries.
const express = require('express');
const cors = require('cors'); // Import the cors middleware
const app = express();
const port = 3000;

// Use CORS middleware to allow cross-origin requests.
// This is necessary because the front-end is served on a different port.
app.use(cors());

// Middleware to parse incoming JSON requests.
app.use(express.json());

// --- Mock Database ---
const students = [
  {
    vtuId: '1BG19CS001',
    password: 'securepassword123',
    name: 'Alice Johnson',
    results: [
      { semester: 1, subjects: [{ code: '18CS32', name: 'Data Structures', grade: 'A' }, { code: '18CS33', name: 'Analog Electronics', grade: 'B' }] },
      { semester: 2, subjects: [{ code: '18CS42', name: 'Analysis of Algorithms', grade: 'A+' }, { code: '18CS43', name: 'Software Engineering', grade: 'A' }] },
    ],
  },
  {
    vtuId: '1BG19CS002',
    password: 'anothersecurepass',
    name: 'Bob Smith',
    results: [
      { semester: 1, subjects: [{ code: '18CS32', name: 'Data Structures', grade: 'B' }, { code: '18CS33', name: 'Analog Electronics', grade: 'C' }] },
      { semester: 2, subjects: [{ code: '18CS42', name: 'Analysis of Algorithms', grade: 'B+' }, { code: '18CS43', name: 'Software Engineering', grade: 'A-' }] },
    ],
  },
  {
    vtuId: '1BG19CS003',
    password: 'thirdstudentpass',
    name: 'Charlie Brown',
    results: [
      { semester: 1, subjects: [{ code: '18CS32', name: 'Data Structures', grade: 'A-' }, { code: '18CS33', name: 'Analog Electronics', grade: 'A' }] },
    ],
  },
];

// --- API Endpoint for Single Student Results (POST) ---
app.post('/api/results', (req, res) => {
  const { vtuId, password } = req.body;

  if (!vtuId || !password) {
    return res.status(400).json({ error: 'VTU ID and password are required.' });
  }

  const student = students.find(s => s.vtuId === vtuId && s.password === password);

  if (student) {
    return res.status(200).json({
      name: student.name,
      results: student.results,
    });
  } else {
    return res.status(401).json({ error: 'Invalid VTU ID or password.' });
  }
});

// --- API Endpoint for All Student Results (GET) ---
// This endpoint returns all student data without passwords.
app.get('/api/all-results', (req, res) => {
    // Map over the students array to create a new array without the password field
    const allResults = students.map(student => ({
        vtuId: student.vtuId,
        name: student.name,
        results: student.results,
    }));
    return res.status(200).json(allResults);
});

// Start the server.
app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
  console.log('API is ready. Use a tool or a frontend to interact with it.');
});
