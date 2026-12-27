const express = require('express');
const { Pool } = require('pg');
const app = express();
const pool = new Pool(); // reads PGHOST, PGUSER, PGPASSWORD, PGDATABASE
app.use(express.json());

const init = () => pool.query('CREATE TABLE IF NOT EXISTS notes (id SERIAL PRIMARY KEY, text TEXT NOT NULL)');

app.get('/health', (req, res) => res.json({ status: 'ok' }));

app.get('/api/notes', async (req, res) => {
  try {
    await init();
    const result = await pool.query('SELECT * FROM notes ORDER BY id');
    res.json(result.rows);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: 'database error' });
  }
});

app.post('/api/notes', async (req, res) => {
  try {
    await init();
    await pool.query('INSERT INTO notes (text) VALUES ($1)', [req.body.text]);
    console.log('note added');
    res.status(201).end();
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: 'database error' });
  }
});

module.exports = app;
