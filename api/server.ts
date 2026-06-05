import express from 'express';
import cors from 'cors';
import db, { initDB } from './db.js';

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

app.get('/api/tasks', (req, res) => {
  db.all('SELECT * FROM tasks', (err: any, rows: any[]) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    const tasks = rows.map(row => ({
      id: row.id,
      title: row.title,
      description: row.description,
      status: row.status,
      createdAt: row.created_at,
      completedAt: row.completed_at
    }));
    res.json(tasks);
  });
});

app.post('/api/tasks', (req, res) => {
  const { title, description } = req.body;
  const id = Date.now().toString();
  const createdAt = new Date().toISOString();
  
  db.run(
    'INSERT INTO tasks (id, title, description, status, created_at) VALUES (?, ?, ?, ?, ?)',
    [id, title, description, 'pending', createdAt],
    function(err) {
      if (err) {
        res.status(500).json({ error: err.message });
        return;
      }
      res.json({ id, title, description, status: 'pending', createdAt });
    }
  );
});

app.put('/api/tasks/:id/complete', (req, res) => {
  const { id } = req.params;
  const { completedAt } = req.body;
  
  db.run(
    'UPDATE tasks SET status = ?, completed_at = ? WHERE id = ?',
    ['completed', completedAt, id],
    function(err) {
      if (err) {
        res.status(500).json({ error: err.message });
        return;
      }
      if ((this as any).changes === 0) {
        res.status(404).json({ error: 'Task not found' });
        return;
      }
      res.json({ success: true });
    }
  );
});

app.put('/api/tasks/:id/cancel', (req, res) => {
  const { id } = req.params;
  
  db.run(
    'UPDATE tasks SET status = ? WHERE id = ?',
    ['cancelled', id],
    function(err) {
      if (err) {
        res.status(500).json({ error: err.message });
        return;
      }
      if ((this as any).changes === 0) {
        res.status(404).json({ error: 'Task not found' });
        return;
      }
      res.json({ success: true });
    }
  );
});

app.delete('/api/tasks/:id', (req, res) => {
  const { id } = req.params;
  
  db.run(
    'DELETE FROM tasks WHERE id = ?',
    [id],
    function(err) {
      if (err) {
        res.status(500).json({ error: err.message });
        return;
      }
      if ((this as any).changes === 0) {
        res.status(404).json({ error: 'Task not found' });
        return;
      }
      res.json({ success: true });
    }
  );
});

const startServer = async () => {
  try {
    await initDB();
    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('Failed to initialize database:', error);
  }
};

startServer();
