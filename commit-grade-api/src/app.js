const express = require('express');
const cors = require('cors');
const { errorHandler } = require('./middleware/error.middleware');

// Import Routes
const authRoutes = require('./routes/auth.routes');
const studentRoutes = require('./routes/student.routes');
const facultyRoutes = require('./routes/faculty.routes');
const assignmentRoutes = require('./routes/assignment.routes');
const evaluationRoutes = require('./routes/evaluation.routes');
const githubRoutes = require('./routes/github.routes');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/student', studentRoutes);
app.use('/api/faculty', facultyRoutes);
app.use('/api/assignments', assignmentRoutes);
app.use('/api/evaluation', evaluationRoutes);
app.use('/api/github', githubRoutes);

// Error Handler
app.use(errorHandler);

module.exports = app;
