const { v4: uuidv4 } = require('uuid');

let tasks = [
  { id: uuidv4(), title: 'Buy groceries', completed: false, priority: 'medium', createdAt: new Date().toISOString() },
  { id: uuidv4(), title: 'Read a book', completed: true, priority: 'low', createdAt: new Date().toISOString() },
  { id: uuidv4(), title: 'Finish project', completed: false, priority: 'high', createdAt: new Date().toISOString() },
];

const Task = {
  getAll: () => tasks,

  getById: (id) => tasks.find(t => t.id === id),

  create: ({ title, priority = 'medium' }) => {
    const task = { id: uuidv4(), title, completed: false, priority, createdAt: new Date().toISOString() };
    tasks.push(task);
    return task;
  },

  update: (id, updates) => {
    const i = tasks.findIndex(t => t.id === id);
    if (i === -1) return null;
    tasks[i] = { ...tasks[i], ...updates, id: tasks[i].id };
    return tasks[i];
  },

  delete: (id) => {
    const i = tasks.findIndex(t => t.id === id);
    if (i === -1) return false;
    tasks.splice(i, 1);
    return true;
  }
};

module.exports = Task;
