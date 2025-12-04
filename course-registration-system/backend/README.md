# Backend (Express + MongoDB)

## Prerequisites
- Node 18+
- MongoDB connection (local or Atlas)

## Setup
1. `cd backend`
2. `cp .env.example .env` and fill MONGO_URI and JWT_SECRET
3. `npm install`
4. `npm run seed` (optional: loads sample courses and admin)
5. `npm run dev` to start in dev mode

Routes:
- POST /api/auth/register
- POST /api/auth/login
- GET /api/courses
- POST /api/courses (admin)
- POST /api/courses/:id/register (student)
- GET /api/registrations/me

See `src` for full implementation.
