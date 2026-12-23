const express = require('express');
const mongoose = require('mongoose');
const Task = require('./task');

const app = express();
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    version: process.env.APP_VERSION || 'dev',
    db: mongoose.connection.readyState === 1 ? 'up' : 'down'
  });
});

app.get('/api/tasks', async (req, res) => {
  res.json(await Task.find().sort({ createdAt: -1 }));
});

app.post('/api/tasks', async (req, res) => {
  const title = typeof req.body?.title === 'string' ? req.body.title.trim() : '';
  if (!title) return res.status(400).json({ error: 'Title is required' });
  res.status(201).json(await Task.create({ title }));
});

app.patch('/api/tasks/:id', async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ error: 'Invalid id' });
  const task = await Task.findByIdAndUpdate(
    req.params.id, { done: Boolean(req.body?.done) }, { returnDocument: 'after' }
  );
  if (!task) return res.status(404).json({ error: 'Not found' });
  res.json(task);
});

app.delete('/api/tasks/:id', async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ error: 'Invalid id' });
  const task = await Task.findByIdAndDelete(req.params.id);
  if (!task) return res.status(404).json({ error: 'Not found' });
  res.status(204).end();
});

app.use((err, req, res, _next) => {
  console.error(err);
  res.status(err.status || 500).json({ error: 'Request failed' });
});

module.exports = app;
