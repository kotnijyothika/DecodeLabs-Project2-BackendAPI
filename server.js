// server.js

const express = require('express');
const cors = require('cors');
const studentRoutes = require('./routes/studentRoutes');

// Initialize Express
const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());
app.use(cors());

// Routes
app.use('/students', studentRoutes);

// Start Server
app.listen(PORT, () => {
    console.log(`✅ Server running at http://localhost:${PORT}`);
    console.log(`📚 API Docs: http://localhost:${PORT}/students`);
});