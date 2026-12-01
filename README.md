# NXT Fit - Team Leaderboard

## About the Project

This is a full-stack web application inspired by The NXT Fit.
The application allows users to manage teams, track scores
and view team rankings through an interactive dashboard.

The purpose of this project is to demonstrate my frontend,
backend and database development skills.

## Features

- Add new teams
- Update team scores
- Delete teams
- Search for teams
- Automatic team rankings
- Dynamic dashboard statistics
- Frontend and backend validation
- Persistent database storage
- Responsive design
- Basic error handling

## Technologies

### Frontend
- React
- JavaScript
- JSX
- CSS
- Vite

### Backend
- Node.js
- Express.js
- REST API
- CORS

### Database
- SQLite
- SQL

### Development Tools
- Visual Studio Code
- Git
- GitHub
- ESLint

## Application Architecture

React Frontend
       |
    Fetch API
       |
Express Backend
       |
SQLite Database

## Project Structure

Team_Leaderboard/
├── backend/
│   ├── database.js
│   ├── server.js
│   └── package.json
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Dashboard.jsx
│   │   ├── Leaderboard.jsx
│   │   └── AddTeam.jsx
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── package.json
└── README.md

## Installation

Make sure Node.js is installed with built-in SQLite support.

### Start the Backend

Open a terminal in the project folder:

```bash
cd backend
npm install
node server.js
```

The backend runs at:
http://localhost:3001

The SQLite database is automatically created and initialized
with sample data.

### Start the Frontend

Open a second terminal in the main project folder:

```bash
npm install
npm run dev
```

The frontend runs at:
http://localhost:5173

Both servers must be running to use the application.

## REST API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/teams | Retrieve all teams |
| POST | /api/teams | Create a new team |
| PUT | /api/teams/:id | Increase team score |
| DELETE | /api/teams/:id | Delete a team |

## Database Structure

Table: teams

| Column | Data Type | Description |
|--------|-----------|-------------|
| id | INTEGER | Primary key |
| name | TEXT | Team name |
| players | INTEGER | Number of players (1-4) |
| score | INTEGER | Team score |

## Testing

The CRUD operations were manually tested by performing
actions in the frontend and verifying the results through
the REST API JSON response.

- Create: Successfully tested
- Read: Successfully tested
- Update: Successfully tested
- Delete: Successfully tested

## Learning Objectives

- React components and hooks
- State management and props
- Asynchronous programming
- REST API development
- CRUD operations
- SQL and database design
- Frontend and backend integration
- Debugging and error handling
- Git version control

## Future Improvements

- User authentication
- Real-time score updates
- Player profiles
- Team management permissions
- Automated testing

## AI Assistance

ChatGPT was used as a learning assistant for project
structure, code implementation, technical explanations
and troubleshooting.

## Disclaimer

This is an independent student portfolio project inspired
by The NXT Fit. It is not an official company application.