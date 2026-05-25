// routes/studentRoutes.js

const express = require('express');
const router = express.Router();

// Import Controller functions
const {
    getAllStudents,
    createStudent,
    deleteStudent
} = require('../controllers/studentController');

// Import Middleware
const validateStudent = require('../middleware/validation');

// --- ROUTES ---

// 1. Route to get all students
// Endpoint: GET /students
router.get('/', getAllStudents);

// 2. Route to add a new student
// Endpoint: POST /students
// We attach 'validateStudent' middleware here to run before the controller
router.post('/', validateStudent, createStudent);

// 3. Route to delete a student
// Endpoint: DELETE /students/:id
router.delete('/:id', deleteStudent);

module.exports = router;