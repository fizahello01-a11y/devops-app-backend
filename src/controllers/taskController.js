const Task = require('../models/Task');

exports.getAll = (req, res) => {
  res.json(Task.getAll());
};

exports.create = (req, res) => {
  const { title, priority } = req.body;
  if (!title || !title.trim()) return res.status(400).json({ error: 'Title is required' });
  res.status(201).json(Task.create({ title: title.trim(), priority }));
};

exports.update = (req, res) => {
  const task = Task.update(req.params.id, req.body);
  if (!task) return res.status(404).json({ error: 'Task not found' });
  res.json(task);
};

exports.remove = (req, res) => {
  const ok = Task.delete(req.params.id);
  if (!ok) return res.status(404).json({ error: 'Task not found' });
  res.status(204).send();
};
