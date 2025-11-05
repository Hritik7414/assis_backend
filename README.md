# MERN Q&A Backend

Backend server for the MERN Stack Q&A Application.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file in the backend directory:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/mern-qa-app
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
NODE_ENV=development
```

3. Make sure MongoDB is running on your system.

4. Run the development server:
```bash
npm run dev
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (protected)

### Questions
- `POST /api/questions` - Create a new question (protected)
- `GET /api/questions?search=text&tag=tagName` - Get all questions with optional search (protected)

### Answers
- `POST /api/answers` - Create an answer (protected)
- `GET /api/answers/:questionId` - Get all answers for a question (protected)

### Insights (Manager Only)
- `POST /api/insights` - Create an insight (manager only)
- `GET /api/insights` - Get all insights (manager only)

