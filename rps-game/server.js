const express = require('express');
const Database = require('better-sqlite3');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Init DB
const db = new Database('games.db');
db.exec(`
  CREATE TABLE IF NOT EXISTS games (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    player1_name TEXT NOT NULL,
    player2_name TEXT NOT NULL,
    player1_score INTEGER NOT NULL,
    player2_score INTEGER NOT NULL,
    winner TEXT NOT NULL,
    rounds TEXT NOT NULL,
    played_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Save a completed game
app.post('/api/games', (req, res) => {
  const { player1_name, player2_name, player1_score, player2_score, winner, rounds } = req.body;
  if (!player1_name || !player2_name) return res.status(400).json({ error: 'Player names required' });

  const stmt = db.prepare(
    `INSERT INTO games (player1_name, player2_name, player1_score, player2_score, winner, rounds)
     VALUES (?, ?, ?, ?, ?, ?)`
  );
  const result = stmt.run(player1_name, player2_name, player1_score, player2_score, winner, JSON.stringify(rounds));
  res.json({ id: result.lastInsertRowid });
});

// Get all games
app.get('/api/games', (req, res) => {
  const games = db.prepare('SELECT * FROM games ORDER BY played_at DESC').all();
  games.forEach(g => { g.rounds = JSON.parse(g.rounds); });
  res.json(games);
});

// Serve index for all routes (SPA)
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
