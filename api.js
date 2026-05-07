// API Configuration
const API_BASE_URL = 'http://localhost:5000/api';

// Fetch all courses
async function fetchCourses() {
    try {
        const response = await fetch(`${API_BASE_URL}/courses`);
        const data = await response.json();
        return data.data;
    } catch (error) {
        console.error('Error fetching courses:', error);
        return [];
    }
}

// Get single course
async function getCourse(id) {
    try {
        const response = await fetch(`${API_BASE_URL}/courses/${id}`);
        const data = await response.json();
        return data.data;
    } catch (error) {
        console.error('Error fetching course:', error);
        return null;
    }
}

// Enroll in course
async function enrollCourse(courseId, email, name) {
    try {
        const response = await fetch(`${API_BASE_URL}/enroll`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                courseId,
                email,
                name
            })
        });
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error enrolling in course:', error);
        return { success: false, message: 'Error enrolling in course' };
    }
}

// Submit contact form
async function submitContact(name, email, message) {
    try {
        const response = await fetch(`${API_BASE_URL}/contact`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                name,
                email,
                message
            })
        });
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error submitting contact form:', error);
        return { success: false, message: 'Error submitting form' };
    }
}

// Get server time
async function getServerTime() {
    try {
        const response = await fetch(`${API_BASE_URL}/time`);
        const data = await response.json();
        return data.data;
    } catch (error) {
        console.error('Error fetching server time:', error);
        return null;
    }
}

// Get statistics
async function getStatistics() {
    try {
        const response = await fetch(`${API_BASE_URL}/statistics`);
        const data = await response.json();
        return data.data;
    } catch (error) {
        console.error('Error fetching statistics:', error);
        return null;
    }
}

// Check server health
async function checkServerHealth() {
    try {
        const response = await fetch(`${API_BASE_URL}/health`);
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Server is not running:', error);
        return { status: 'Server is not running' };
    }
}
