# BCA Wala Backend

Express.js backend server for the BCA Wala platform with API endpoints for courses, enrollments, and contact forms.

## Features

- ✨ RESTful API for courses
- 📝 Contact form submission
- 👤 Course enrollment system
- 📊 Statistics and analytics
- ⏰ Real-time server time
- 🛡️ CORS support for frontend integration
- 📱 JSON request/response handling

## Installation

1. Navigate to the backend folder:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Start the server:
```bash
npm start
```

For development with auto-reload:
```bash
npm run dev
```

The server will run on `http://localhost:5000` by default.

## API Endpoints

### Health Check
- **GET** `/api/health` - Check if server is running

### Courses
- **GET** `/api/courses` - Get all courses
- **GET** `/api/courses/:id` - Get specific course by ID

### Enrollment
- **POST** `/api/enroll` - Enroll in a course
  - Required fields: `courseId`, `email`, `name`

### Contact
- **POST** `/api/contact` - Submit contact form
  - Required fields: `name`, `email`, `message`

### Statistics
- **GET** `/api/statistics` - Get platform statistics

### Time
- **GET** `/api/time` - Get current server time

## Environment Variables

Create a `.env` file in the backend folder:

```
PORT=5000
NODE_ENV=development
```

## Example Usage

### Fetch Courses
```bash
curl http://localhost:5000/api/courses
```

### Enroll in Course
```bash
curl -X POST http://localhost:5000/api/enroll \
  -H "Content-Type: application/json" \
  -d '{"courseId": 1, "email": "user@example.com", "name": "John Doe"}'
```

### Submit Contact Form
```bash
curl -X POST http://localhost:5000/api/contact \
  -H "Content-Type: application/json" \
  -d '{"name": "John", "email": "john@example.com", "message": "Hello!"}'
```

## Technologies Used

- **Express.js** - Web framework
- **CORS** - Cross-Origin Resource Sharing
- **Body Parser** - Request body parsing
- **Dotenv** - Environment variables

## Notes

- Currently uses in-memory storage. For production, integrate a database (MongoDB, PostgreSQL, etc.)
- Data persists only during the server session
- All endpoints return JSON responses with `success` and `data` fields

## Future Enhancements

- [ ] Database integration (MongoDB/PostgreSQL)
- [ ] User authentication and authorization
- [ ] Email notifications for contact forms
- [ ] Payment gateway integration for enrollments
- [ ] Advanced analytics dashboard
- [ ] Course management system
