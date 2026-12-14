// starter.ts
import express from 'express';
import type { Router } from 'express';

export type Task = { id: number; title: string; completed: boolean };

/**
 * Creates an in-memory CRUD router for tasks.
 */
export function createCrudRouter(): Router {
  const router = express.Router();
  let tasks: Task[] = [];
  let nextId = 1;

  // TODO: Implement GET /, GET /:id, POST /, PUT /:id, DELETE /:id

  return router;
}
