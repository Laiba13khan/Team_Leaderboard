import { useState } from 'react';

function AddTeam({ onAddTeam }) {

    const [name, setName] = useState("");
    const [players, setPlayers] = useState(1);
    const [score, setScore] = useState(0);

    function handleSubmit(event) {
        event.preventDefault();

        if (name.trim() === "") {
            return;
        }

        const newTeam = {
            id: Date.now(),
            name: name.trim(),
            players: Number(players),
            score: Number(score)
        };

        onAddTeam(newTeam);

        setName("");
        setPlayers(1);
        setScore(0);
    }

    return (
        <div className="add-team">
            <h2>Add New Team</h2>

            <form onSubmit={handleSubmit}>
    <div className="form-group">
        <label htmlFor="name">Team Name</label>
        <input
            id="name"
            type="text"
            placeholder="Enter team name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
        />
    </div>

    <div className="form-group">
        <label htmlFor="players">Number of Players</label>
        <input
            id="players"
            type="number"
            min="1"
            max="4"
            value={players}
            onChange={(e) => setPlayers(e.target.value)}
            required
        />
    </div>

    <div className="form-group">
        <label htmlFor="score">Team Score</label>
        <input
            id="score"
            type="number"
            min="0"
            value={score}
            onChange={(e) => setScore(e.target.value)}
            required
        />
    </div>

    <button type="submit">Add Team</button>
</form>
        </div>
    );
}

export default AddTeam;