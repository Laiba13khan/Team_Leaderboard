const { DatabaseSync } = require('node:sqlite');
const path = require('node:path');

const db = new DatabaseSync(
    path.join(__dirname, 'teams.db')
);

console.log("Database connected successfully");

db.exec(`
    CREATE TABLE IF NOT EXISTS teams (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        players INTEGER NOT NULL CHECK(players BETWEEN 1 AND 4),
        score INTEGER NOT NULL DEFAULT 0 CHECK(score >= 0)
    )
`);

db.exec(`
    CREATE TABLE IF NOT EXISTS initialization (
        id INTEGER PRIMARY KEY
    )
`);

const initialized = db.prepare(
    "SELECT id FROM initialization WHERE id = 1"
).get();

if (!initialized) {
    db.exec(`
        BEGIN TRANSACTION;

        INSERT INTO teams (name, players, score) VALUES
        ('Team A', 4, 120),
        ('Team B', 3, 95),
        ('Team C', 4, 150),
        ('Team D', 2, 80);

        INSERT INTO initialization (id) VALUES (1);

        COMMIT;
    `);

    console.log("Sample teams added successfully");
}

module.exports = db;