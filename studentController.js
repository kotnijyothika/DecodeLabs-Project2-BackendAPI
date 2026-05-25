// controllers/studentController.js

// Import the data array
const students = require('../data/studentStore');

// 1. GET ALL STUDENTS
const getAllStudents = (req, res) => {
    try {
        res.status(200).json({
            success: true,
            count: students.length,
            data: students
        });
    } catch (error) {
        res.status(500).json({ error: "Server Error" });
    }
};

// 2. POST (ADD) A STUDENT
const createStudent = (req, res) => {
    try {
        const { name, age, email } = req.body;

        // Create a new student object
        const newStudent = {
            // Generate a unique ID based on timestamp + random number
            id: Date.now(),
            name,
            age,
            email,
            createdAt: new Date().toISOString()
        };

        // Add to our array
        students.push(newStudent);

        // Return success response
        res.status(201).json({
            success: true,
            message: "Student created successfully",
            data: newStudent
        });
    } catch (error) {
        res.status(500).json({ error: "Server Error" });
    }
};

// 3. DELETE A STUDENT (Bonus Feature)
const deleteStudent = (req, res) => {
    try {
        const { id } = req.params;
        const studentId = parseInt(id);

        // Find index of student
        const index = students.findIndex(s => s.id === studentId);

        if (index !== -1) {
            students.splice(index, 1); // Remove from array
            res.status(200).json({
                success: true,
                message: `Student with ID ${studentId} deleted.`
            });
        } else {
            res.status(404).json({
                success: false,
                error: "Student not found."
            });
        }
    } catch (error) {
        res.status(500).json({ error: "Server Error" });
    }
};

module.exports = { getAllStudents, createStudent, deleteStudent };