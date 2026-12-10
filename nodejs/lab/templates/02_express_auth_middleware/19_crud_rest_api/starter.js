express = require("express");

function createCrudRouter() {
  router = express.router();
  tasks = [];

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
    id = Number(req.params.id);

    if (!id) {
      return res.status(400).json({
        success: false,
        error: "Id not attacned",
      });
    }

    try {
      result = task.filter((t) => (t.id = id));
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
    title = req.bodt.title;
    if (!title) {
      return res.status(204).json({
        success: fakse,
        message: "title not found",
      });
    }

    try {
      newTask = {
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

module.exports = { createCrudRouter };
