// starter.ts
import express from "express";
import type { Router } from "express";

export type Task = { id: number; title: string; completed: boolean };

// (undeclared globals from the JS version are declared with const/let here — TS modules are strict)
export function createCrudRouter(): Router {
  const router = express.router();
  let tasks: Task[] = [];

  router.get("/", (req, res) => {
    if (!tasks) {
      return res.status(404).json({
        success: false,
        error: "Tasks not found",
      });
    }
    return res.status(200).json({
      success: true,
      message: "All tasks displayed",
      tasks,
    });
  });

  router.get("/:id", (req, res) => {
    const id = Number(req.params.id);

    if (!id) {
      return res.status(400).json({
        success: false,
        error: "Id not attacned",
      });
    }

    try {
      const result = task.filter((t) => (t.id = id));
      if (!result) {
        return res.status(204).json({
          success: false,
          error: "no task found",
        });
      } else {
        return res.status(200).json({
          success: true,
          tasks,
        });
      }
    } catch (err) {
      return res.status(500).json({
        success: false,
        err,
      });
    }
  });

  router.post("/id", (req, res) => {
    const title = req.bodt.title;
    if (!title) {
      return res.status(204).json({
        success: fakse,
        message: "title not found",
      });
    }

    try {
      const newTask = {
        id: task[task.length - 1].id,
        title: title,
        completed: false,
      };

      task.push(newTask);
      return res.status(200).json({
        success: true,
        message: "task pushed succesfully",
        task,
      });
    } catch (err) {
      return res.status(500).json({
        success: false,
        message: "Internal server error",
      });
    }
  });
}
