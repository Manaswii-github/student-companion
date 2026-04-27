# Student Life Companion

Full-stack Student Companion app with React + Vite, TailwindCSS, Node.js + Express, MongoDB, and JWT auth.

## Setup

1. Install dependencies:
   - `cd server && npm install`
   - `cd ../client && npm install`

2. Configure backend:
   - copy `server/.env.example` to `server/.env`
   - set `MONGODB_URI` and `JWT_SECRET`

3. Seed sample data:
   - `cd server && npm run seed`

4. Run locally:
   - backend: `cd server && npm run dev`
   - frontend: `cd client && npm run dev`

## Backend API

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET/POST/PUT/DELETE /api/tasks`
- `GET/POST/PUT/DELETE /api/assignments`
- `GET/POST/PUT/DELETE /api/notes`
- `GET /api/quizzes/:subject`
- `POST /api/quizzes/:id/submit`
- `GET /api/resources/:subject`
- `GET/PUT /api/user/progress`
- `GET /api/analytics/weekly`

## Frontend

Built with React Router v6, TailwindCSS, Lucide icons, and modular page routes.
