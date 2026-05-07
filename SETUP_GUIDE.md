# BCA Wala - Complete Setup Guide

This guide will help you set up and run the BCA Wala platform with the frontend and backend.

## What's New

✨ **Dynamic Features:**
- Real-time clock display in the navbar
- Dark mode toggle with persistence
- Particle animation effects
- Responsive design

🔌 **Backend Integration:**
- Node.js/Express REST API
- Course management endpoints
- Contact form submissions
- Enrollment system
- Statistics API

## Prerequisites

- Node.js (v14 or higher) - [Download](https://nodejs.org/)
- npm (comes with Node.js)
- A modern web browser

## Quick Start

### 1. Start the Backend

```bash
# Navigate to backend folder
cd backend

# Install dependencies
npm install

# Start the server
npm start
```

The backend will run on: `http://localhost:5000`

You should see:
```
BCA Wala Backend running on http://localhost:5000
Health check: http://localhost:5000/api/health
```

### 2. Open the Frontend

1. Open any HTML file in your browser or use a local server:

```bash
# Using Python 3
python -m http.server 8000

# Using Python 2
python -m SimpleHTTPServer 8000

# Using Node.js (install globally: npm install -g http-server)
http-server
```

2. Open your browser to `http://localhost:8000` (or `http://localhost:3000` depending on your server)

## Features

### Dark Mode
- Click the moon icon (🌙) in the top-right navbar
- Your preference is saved automatically
- Smooth transitions between light and dark themes

### Real-Time Clock
- Display in the navbar showing current time (HH:MM:SS)
- Updates every second
- Works with both light and dark modes

### Dynamic Course Loading
- Courses are loaded from the backend API
- Visit the Courses page to see all available courses
- Click "Enroll Now" to enroll (connects to backend)

### Contact Form
- Submit messages through the contact page
- Data is sent to the backend API
- Form validation included

## API Endpoints

All API endpoints are available at `http://localhost:5000/api/`

### Available Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/health` | Server health check |
| GET | `/courses` | Get all courses |
| GET | `/courses/:id` | Get specific course |
| POST | `/enroll` | Enroll in a course |
| POST | `/contact` | Submit contact form |
| GET | `/statistics` | Get platform statistics |
| GET | `/time` | Get server time |

### Example API Calls

**Get all courses:**
```javascript
fetch('http://localhost:5000/api/courses')
  .then(res => res.json())
  .then(data => console.log(data))
```

**Enroll in a course:**
```javascript
fetch('http://localhost:5000/api/enroll', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    courseId: 1,
    email: 'user@example.com',
    name: 'John Doe'
  })
})
.then(res => res.json())
.then(data => console.log(data))
```

## File Structure

```
niche web/
├── index.html           # Home page
├── courses.html         # Courses page
├── about.html           # About page
├── contact.html         # Contact page
├── login.html           # Login page
├── style.css            # Styling (includes dark mode)
├── script.js            # Frontend JavaScript (dark mode, clock)
├── api.js               # API client functions
├── backend/
│   ├── server.js        # Express server
│   ├── package.json     # Dependencies
│   ├── .env             # Environment variables
│   └── README.md        # Backend documentation
└── README.md            # Project documentation
```

## Customization

### Change Backend Port
Edit `backend/.env`:
```
PORT=5001
```

### Add More Courses
Edit `backend/server.js` and add to the `courses` array:
```javascript
{
    id: 4,
    title: 'Your Course Title',
    description: 'Course description',
    instructor: 'Instructor name',
    duration: '8 weeks',
    level: 'Beginner',
    price: 2999,
    students: 500,
    rating: 4.8
}
```

### Customize Colors
Edit `style.css` to change:
- Primary color: `#007bff` (blue)
- Secondary color: `#28a745` (green)
- Dark mode accent: `#00d4ff`

## Troubleshooting

### Backend not starting
- Make sure Node.js is installed: `node --version`
- Install dependencies: `npm install` in the backend folder
- Check if port 5000 is already in use

### Frontend can't connect to backend
- Make sure backend is running on `http://localhost:5000`
- Check browser console for errors (F12)
- Clear browser cache and refresh

### Dark mode not working
- Check if JavaScript is enabled
- Clear localStorage: `localStorage.clear()` in console
- Refresh the page

### Clock not displaying
- Make sure JavaScript is enabled
- Check browser console for errors
- Verify script.js is loaded

## Production Deployment

### Frontend
- Upload HTML, CSS, JS files to web hosting
- Use a static file server (GitHub Pages, Netlify, Vercel, etc.)

### Backend
- Deploy to Node.js hosting (Heroku, Railway, Render, etc.)
- Update API_BASE_URL in api.js to your production server
- Use a real database instead of in-memory storage
- Set up environment variables

## Next Steps

1. **Add Database**: Replace in-memory storage with MongoDB or PostgreSQL
2. **User Authentication**: Add login/signup functionality
3. **Email Notifications**: Send confirmation emails for enrollments
4. **Payment Integration**: Add Stripe or Razorpay for payments
5. **Analytics Dashboard**: Track user behavior and course performance

## Support

For issues or questions, check:
- Backend README: `backend/README.md`
- Console errors (F12 in browser)
- Terminal output for backend logs

Enjoy using BCA Wala! 🚀
