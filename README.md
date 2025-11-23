### HRMS – Employee & Team Management System

A simple HR management system built with React (Class Components), Node.js, Express, PostgreSQL, and Sequelize ORM.
The system includes Employees, Teams, and Logs with JWT authentication and role isolation.

## Features

## Authentication

Login and Register

JWT Access Token

Protected API routes

## Employees

Create, update, delete employees

List employees with team info

Search-friendly structure

Uses PostgreSQL + Sequelize models

## Teams

Create, update, delete teams

Teams can be assigned to employees

Team dashboard with table-style layout

Gracefully handles “no teams configured yet”

## Logs

All key actions are logged into the DB

Log table includes:

ID

Action

User

Timestamp

Includes organisation filtering

## Dashboard

Employee Dashboard

Team Dashboard

Log Dashboard

Navigation bar on top

Fully class-based React components

Uses simple fetch() API calls

### Tech Stack
## Frontend

React (Class Components)

React Router v5

CSS Modules

Fetch API for backend requests

## Backend

Node.js

Express.js

PostgreSQL

Sequelize ORM

JWT Authentication

### Folder Structure

## Frontend
frontend/
  src/
    components/
      Login/
      Register/
      EmployeeDashboard/
      TeamDashboard/
      LogDashboard/
    App.js
    index.js

## Backend
backend/
  config/config.json
  models/
    index.js
    user.js
    employee.js
    team.js
    employeeTeam.js
    log.js
  controllers/
    authController.js
    employeeController.js
    teamController.js
    logController.js
  routes/
    auth.js
    employees.js
    teams.js
    logs.js
  middlewares/
    authMiddleware.js
  server.js

## Environment Variables

Create .env in the backend root:

JWT_SECRET=your_secret_key
PORT=5000

DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=yourpassword
DB_NAME=hrms_db

### How to Run Locally

## Backend
cd backend
npm install
npx sequelize db:migrate
npm start

## Frontend
cd frontend
npm install
npm start

### API Endpoints (Summary)

## Auth
POST /api/auth/register
POST /api/auth/login

## Employees
GET    /api/employees
POST   /api/employees
PUT    /api/employees/:id
DELETE /api/employees/:id

## Teams
GET    /api/teams
POST   /api/teams
PUT    /api/teams/:id
DELETE /api/teams/:id

POST   /api/teams/:teamId/assign
DELETE /api/teams/:teamId/unassign

## Logs
GET /api/logs

### Deployment Guide
## Frontend – Vercel

Push frontend to GitHub

Go to vercel.com → New Project

Import the frontend repo

Set environment variable:

REACT_APP_API_URL=https://your-backend.onrender.com


Deploy

Update frontend fetch URLs to use this variable (you already did this pattern in structure)

## Backend – Render

Push backend to GitHub

Go to render.com → Web Service → Build from GitHub

Set:

Build command: npm install

Start command: npm start

Add environment variables:

JWT_SECRET=your_secret
DB_HOST=your.render.postgres.host
DB_USERNAME=...
DB_PASSWORD=...
DB_NAME=...


Deploy

Copy the backend URL (example: https://hrms-api.onrender.com)

Replace local http://localhost:5000 in frontend with your Render URL

### Final Notes for Submission

Include this in your GitHub repository as well:

The project supports login, employee management, team management and logs.

Team assignment UI is implemented and responds to backend structure.

Fully class-based React as required.

Backend is organized with controllers, routes, models and middleware.

All CRUD operations work with PostgreSQL through Sequelize.
