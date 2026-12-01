import { useState } from 'react';
function Leaderboard({ teams, onUpdateScore, onDeleteTeam }) {
const [search, setSearch] = useState("");
    const sortedTeams = [...teams].sort(
        (a, b) => b.score - a.score
    );
    const filteredTeams = sortedTeams.filter(team =>
    team.name.toLowerCase().includes(search.toLowerCase())
);

    return (
        <div className="leaderboard">
            <h2>Team Rankings</h2>
            <input
            className="search-input"
            type="text"
            placeholder="Search teams..."
            aria-label="Search teams"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
        />  

            <table>
                <thead>
                    <tr>
                        <th>Rank</th>
                        <th>Team</th>
                        <th>Players</th>
                        <th>Score</th>
                        <th>Actions</th>
                    </tr>
                </thead>

                <tbody>
                    {filteredTeams.map((team) => (
                        <tr key={team.id}>
                           <td>{sortedTeams.indexOf(team) + 1}</td>
                            <td>{team.name}</td>
                            <td>{team.players}</td>
                            <td className="score">{team.score}</td>
                            <td>
                                <button
                                    className="update-btn"
                                    onClick={() => onUpdateScore(team.id)}
                                >
                                    +10 Points
                                </button>

                                <button
                                    className="delete-btn"
                                    onClick={() => onDeleteTeam(team.id)}
                                >
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default Leaderboard;