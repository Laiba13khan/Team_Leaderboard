function Dashboard({ teams }) {

    const totalTeams = teams.length;

    const totalPoints = teams.reduce(
        (total, team) => total + team.score, 0
    );

    const sortedTeams = [...teams].sort(
        (a, b) => b.score - a.score
    );

    const topTeam = sortedTeams.length > 0
        ? sortedTeams[0].name
        : "No teams";

    return (
        <div className="dashboard">
            <div className="card">
                <h3>Total Teams</h3>
                <h2>{totalTeams}</h2>
            </div>

            <div className="card">
                <h3>Total Points</h3>
                <h2>{totalPoints}</h2>
            </div>

            <div className="card">
                <h3>Top Team</h3>
                <h2>{topTeam}</h2>
            </div>
        </div>
    );
}

export default Dashboard;