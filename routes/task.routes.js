const express = require("express");
const router = express.Router();
const taskController = require("../controllers/task.controller");
const { validateTask } = require("../middleware/task.middleware");

// Create Task
router.post("/tasks", validateTask, taskController.createTask);

// Get Tasks
router.get("/tasks", taskController.getTasks);

// Update Task
router.patch("/tasks/:id", validateTask, taskController.updateTask);

// Delete Tasks by Priority
router.delete("/tasks", taskController.deleteTasksByPriority);

module.exports = router;
