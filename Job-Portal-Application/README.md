# Job Portal Web Application (MERN)

This project has been restructured into a frontend (React) and backend (Node.js/Express) architecture.

## Folder Structure

- `/backend`: Express server, MongoDB models, and API routes.
- `/frontend`: React application built with Vite.

## Getting Started

### 1. Backend Setup
```bash
cd backend
npm install
npm run dev
```
The backend runs on `http://localhost:3000`.

### 2. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```
The frontend runs on `http://localhost:5173`.

## Changes Made
- Migrated all EJS views to React components.
- Implemented `AuthContext` for session management.
- Added CORS support to the backend.
- Injected middleware in the backend to support both traditional EJS and JSON API responses without changing controller logic.
- Restructured files into `frontend` and `backend` folders for better separation of concerns.