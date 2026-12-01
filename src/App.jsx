import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Dashboard from './components/Dashboard';
import Leaderboard from './components/Leaderboard';
import AddTeam from './components/AddTeam';
import './App.css';

function App() {

const [teams, setTeams] = useState(() => {

    const savedTeams = localStorage.getItem("teams");

    if (savedTeams) {
        return JSON.parse(savedTeams);
    }

    return [
        { id: 1, name: "Team A", players: 4, score: 120 },
        { id: 2, name: "Team B", players: 3, score: 95 },
        { id: 3, name: "Team C", players: 4, score: 150 },
        { id: 4, name: "Team D", players: 2, score: 80 }
    ];
});
  useEffect(() => {
      localStorage.setItem("teams", JSON.stringify(teams));
  }, [teams]);

    function addTeam(newTeam) {
        setTeams([...teams, newTeam]);
    }

    function updateScore(id) {
        setTeams(teams.map(team =>
            team.id === id
                ? { ...team, score: team.score + 10 }
                : team
        ));
    }

    function deleteTeam(id) {
        setTeams(teams.filter(team => team.id !== id));
    }

    return (
        <div>
            <Navbar />

            <main>
                <h1>Welcome to the Team Leaderboard</h1>
                <p>Track your team's progress and achievements.</p>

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