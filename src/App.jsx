import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Dashboard from './components/Dashboard';
import Leaderboard from './components/Leaderboard';
import AddTeam from './components/AddTeam';
import './App.css';

const API_URL = "http://localhost:3001/api/teams";

function App() {

    const [teams, setTeams] = useState([]);
    const [error, setError] = useState("");

    // Retrieve teams from the database
    async function fetchTeams() {
        try {
            const response = await fetch(API_URL);

            if (!response.ok) {
                throw new Error("Could not retrieve teams");
            }

            const data = await response.json();
            setTeams(data);
            setError("");
        } catch (error) {
            setError(error.message);
        }
    }

    // Load teams when the application starts
    useEffect(() => {
        fetchTeams();
    }, []);

    // Add a new team
    async function addTeam(newTeam) {
        try {
            const response = await fetch(API_URL, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(newTeam)
            });

            if (!response.ok) {
                throw new Error("Could not add team");
            }

            await fetchTeams();
        } catch (error) {
            setError(error.message);
        }
    }

    // Update team score
    async function updateScore(id) {
        try {
            const response = await fetch(`${API_URL}/${id}`, {
                method: "PUT"
            });

            if (!response.ok) {
                throw new Error("Could not update score");
            }

            await fetchTeams();
        } catch (error) {
            setError(error.message);
        }
    }

    // Delete a team
    async function deleteTeam(id) {
        try {
            const response = await fetch(`${API_URL}/${id}`, {
                method: "DELETE"
            });

            if (!response.ok) {
                throw new Error("Could not delete team");
            }

            await fetchTeams();
        } catch (error) {
            setError(error.message);
        }
    }

    return (
        <div>
            <Navbar />

            <main>
                <h1>Welcome to the Team Leaderboard</h1>
                <p>Track your team's progress and achievements.</p>

                {error && <p className="error">{error}</p>}

                <Dashboard teams={teams} />

                <AddTeam onAddTeam={addTeam} />

                <Leaderboard
                    teams={teams}
                    onUpdateScore={updateScore}
                    onDeleteTeam={deleteTeam}
                />
            </main>
        </div>
    );
}

export default App;