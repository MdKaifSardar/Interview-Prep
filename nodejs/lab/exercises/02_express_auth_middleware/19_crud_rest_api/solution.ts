// solution.ts
import express from 'express';
import type { Router } from 'express';

export type Task = { id: number; title: string; completed: boolean };

// Request body shapes: what the client is allowed to send
type CreateTaskBody = { title?: unknown };
type UpdateTaskBody = { title?: string; completed?: unknown };

export function createCrudRouter(): Router {
  const router = express.Router();
  const tasks: Task[] = [];
  let nextId = 1;

  router.get('/', (_req, res) => {
    res.json(tasks);
  });

  router.get('/:id', (req, res) => {
    const id = Number(req.params.id);
    const task = tasks.find((t) => t.id === id);
    if (!task) return res.status(404).json({ error: 'Task not found' });
    res.json(task);
  });

  router.post('/', (req, res) => {
    const { title } = (req.body || {}) as CreateTaskBody;
    if (!title || typeof title !== 'string') {
      return res.status(400).json({ error: 'Title is required' });
    }

    const newTask: Task = { id: nextId++, title, completed: false };
    tasks.push(newTask);
    res.status(201).json(newTask);
  });

  router.put('/:id', (req, res) => {
    const id = Number(req.params.id);
    const task = tasks.find((t) => t.id === id);
    if (!task) return res.status(404).json({ error: 'Task not found' });

    const body = req.body as UpdateTaskBody;
    if (body.title !== undefined) task.title = body.title;
    if (body.completed !== undefined) task.completed = Boolean(body.completed);

    res.json(task);
  });

  router.delete('/:id', (req, res) => {
    const id = Number(req.params.id);
    const index = tasks.findIndex((t) => t.id === id);
    if (index === -1) return res.status(404).json({ error: 'Task not found' });

    tasks.splice(index, 1);
    res.status(204).end();
  });

  return router;
}
