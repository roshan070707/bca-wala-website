const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// In-memory storage for demo (replace with database in production)
let contacts = [];
let enrollments = [];

// Sample courses data
const courses = [
    {
        id: 1,
        title: 'Python Mastery',
        description: 'From basics to advanced AI with Python. Build real projects.',
        instructor: 'John Developer',
        duration: '12 weeks',
        level: 'Beginner to Advanced',
        price: 4999,
        students: 1250,
        rating: 4.8
    },
    {
        id: 2,
        title: 'DSA Pro',
        description: 'Data Structures & Algorithms for coding interviews and efficiency.',
        instructor: 'Jane Algorithm',
        duration: '10 weeks',
        level: 'Intermediate',
        price: 3999,
        students: 950,
        rating: 4.9
    },
    {
        id: 3,
        title: 'Web Dev Elite',
        description: 'Full-stack development with modern frameworks and tools.',
        instructor: 'Mike WebDev',
        duration: '16 weeks',
        level: 'Beginner to Advanced',
        price: 5999,
        students: 1800,
        rating: 4.7
    }
];

// Routes

// Health check
app.get('/api/health', (req, res) => {
    res.json({
        status: 'Server is running',
        timestamp: new Date().toISOString()
    });
});

// Get all courses
app.get('/api/courses', (req, res) => {
    res.json({
        success: true,
        data: courses
    });
});

// Get single course
app.get('/api/courses/:id', (req, res) => {
    const course = courses.find(c => c.id === parseInt(req.params.id));
    if (!course) {
        return res.status(404).json({
            success: false,
            message: 'Course not found'
        });
    }
    res.json({
        success: true,
        data: course
    });
});

// Enroll in course
app.post('/api/enroll', (req, res) => {
    const { courseId, email, name } = req.body;

    if (!courseId || !email || !name) {
        return res.status(400).json({
            success: false,
            message: 'Missing required fields'
        });
    }

    const enrollment = {
        id: enrollments.length + 1,
        courseId,
        email,
        name,
        enrolledAt: new Date().toISOString()
    };

    enrollments.push(enrollment);

    res.status(201).json({
        success: true,
        message: 'Enrolled successfully',
        data: enrollment
    });
});

// Submit contact form
app.post('/api/contact', (req, res) => {
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
        return res.status(400).json({
            success: false,
            message: 'Missing required fields'
        });
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        return res.status(400).json({
            success: false,
            message: 'Invalid email format'
        });
    }

    const contact = {
        id: contacts.length + 1,
        name,
        email,
        message,
        submittedAt: new Date().toISOString()
    };

    contacts.push(contact);

    res.status(201).json({
        success: true,
        message: 'Message received! We will get back to you soon.',
        data: contact
    });
});

// Get statistics
app.get('/api/statistics', (req, res) => {
    const totalEnrollments = enrollments.length;
    const totalContacts = contacts.length;
    const totalStudents = courses.reduce((sum, c) => sum + c.students, 0);

    res.json({
        success: true,
        data: {
            totalCourses: courses.length,
            totalStudents,
            totalEnrollments,
            totalContactMessages: totalContacts,
            timestamp: new Date().toISOString()
        }
    });
});

// Get current time
app.get('/api/time', (req, res) => {
    res.json({
        success: true,
        data: {
            currentTime: new Date().toISOString(),
            timestamp: Date.now()
        }
    });
});

// 404 handler
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: 'Endpoint not found'
    });
});

// Error handler
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({
        success: false,
        message: 'Internal server error',
        error: process.env.NODE_ENV === 'development' ? err.message : undefined
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`BCA Wala Backend running on http://localhost:${PORT}`);
    console.log(`Health check: http://localhost:${PORT}/api/health`);
});
