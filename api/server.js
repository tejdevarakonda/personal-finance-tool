const express = require('express');
const cors = require('cors');
const sqlite3 = require('sqlite3');
const { open } = require('sqlite');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3001;
const DB_PATH = path.join(__dirname, 'database.sqlite');

let db;

async function initDb() {
  db = await open({
    filename: DB_PATH,
    driver: sqlite3.Database
  });

  await db.exec(`
    CREATE TABLE IF NOT EXISTS expenses (
      id TEXT PRIMARY KEY,
      amount INTEGER NOT NULL,
      category TEXT NOT NULL,
      description TEXT,
      date TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);
  console.log('Database initialized');
}

// POST /expenses - Create a new expense (idempotent)
app.post('/expenses', async (req, res) => {
  const { id, amount, category, description, date } = req.body;

  if (!id || typeof amount !== 'number' || !category || !date) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  if (amount < 0) {
     return res.status(400).json({ error: 'Amount cannot be negative' });
  }

  try {
    await db.run(
      'INSERT INTO expenses (id, amount, category, description, date) VALUES (?, ?, ?, ?, ?)',
      [id, amount, category, description, date]
    );
    
    // Fetch the newly created record to return
    const newExpense = await db.get('SELECT * FROM expenses WHERE id = ?', id);
    return res.status(201).json(newExpense);

  } catch (error) {
    // If idempotency key already exists, return the existing record instead of an error
    if (error.code === 'SQLITE_CONSTRAINT') {
       console.log(`Idempotent retry for expense ID: ${id}`);
       const existingExpense = await db.get('SELECT * FROM expenses WHERE id = ?', id);
       if (existingExpense) {
           return res.status(200).json(existingExpense);
       }
    }
    console.error('Error creating expense:', error);
    return res.status(500).json({ error: 'Internal server error' });
  }
});

// GET /expenses - Retrieve list of expenses
app.get('/expenses', async (req, res) => {
  const { category, sort, date } = req.query;

  let query = 'SELECT * FROM expenses';
  const params = [];
  const filters = [];

  if (category) {
    filters.push('category = ?');
    params.push(category);
  }

  if (date) {
    filters.push('date = ?');
    params.push(date);
  }

  if (filters.length > 0) {
    query += ' WHERE ' + filters.join(' AND ');
  }

  if (sort === 'date_desc') {
    query += ' ORDER BY date DESC, created_at DESC';
  } else if (sort === 'date_asc') {
    query += ' ORDER BY date ASC, created_at ASC';
  } else if (sort === 'amount_desc') {
    query += ' ORDER BY amount DESC, created_at DESC';
  } else if (sort === 'amount_asc') {
    query += ' ORDER BY amount ASC, created_at ASC';
  } else {
    query += ' ORDER BY created_at DESC';
  }

  try {
    const expenses = await db.all(query, params);
    res.json(expenses);
  } catch (error) {
    console.error('Error fetching expenses:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

initDb().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}).catch(err => {
    console.error('Failed to initialize database', err);
});
