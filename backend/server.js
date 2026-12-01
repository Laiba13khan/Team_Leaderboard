const express = require('express');
const cors = require('cors');
const db = require('./database');

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

// GET - Retrieve all teams
app.get('/api/teams', (req, res) => {
    const teams = db.prepare(
        'SELECT * FROM teams ORDER BY score DESC'
    ).all();

    res.json(teams);
});

// POST - Add a new team
app.post('/api/teams', (req, res) => {
    const { name, players, score } = req.body;

    if (
        typeof name !== 'string' ||
        !name.trim() ||
        !Number.isInteger(players) ||
        players < 1 ||
        players > 4 ||
        !Number.isInteger(score) ||
        score < 0
    ) {
        return res.status(400).json({
            message: "Invalid team data"
        });
    }

    const result = db.prepare(
        'INSERT INTO teams (name, players, score) VALUES (?, ?, ?)'
    ).run(name.trim(), players, score);

    res.status(201).json({
        id: result.lastInsertRowid,
        name: name.trim(),
        players,
        score
    });
});

// PUT - Increase team score
app.put('/api/teams/:id', (req, res) => {
    const id = req.params.id;

    const result = db.prepare(
        'UPDATE teams SET score = score + 10 WHERE id = ?'
    ).run(id);

    if (result.changes === 0) {
        return res.status(404).json({
            message: "Team not found"
        });
    }

    res.json({ message: "Score updated successfully" });
});

// DELETE - Remove a team
app.delete('/api/teams/:id', (req, res) => {
    const id = req.params.id;

    const result = db.prepare(
        'DELETE FROM teams WHERE id = ?'
    ).run(id);

    if (result.changes === 0) {
        return res.status(404).json({
            message: "Team not found"
        });
    }

    res.json({ message: "Team deleted successfully" });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});