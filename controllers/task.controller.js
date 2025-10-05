const Task = require("../models/task.model");

// Create Task
exports.createTask = async (req, res) => {
    try {
        const { title, description, priority, dueDate } = req.body;

        const existingTask = await Task.findOne({ title });
        if (existingTask) return res.status(400).json({ message: "Title already exists" });

        const task = new Task({ title, description, priority, dueDate });
        await task.save();
        res.status(201).json(task);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Get Tasks
exports.getTasks = async (req, res) => {
    try {
        const { priority, isCompleted } = req.query;
        let filter = {};

        if (priority) filter.priority = priority;
        if (isCompleted !== undefined) filter.isCompleted = isCompleted === "true";

        const tasks = await Task.find(filter);
        res.json(tasks);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Update Task
exports.updateTask = async (req, res) => {
    try {
        const { title, description, priority, isCompleted } = req.body;
        const updateData = {};

        if (title) updateData.title = title;
        if (description) updateData.description = description;
        if (priority) updateData.priority = priority;
        if (isCompleted !== undefined) {
            updateData.isCompleted = isCompleted;
            if (isCompleted === true) updateData.completionDate = new Date();
        }

        const task = await Task.findByIdAndUpdate(req.params.id, updateData, { new: true });
        if (!task) return res.status(404).json({ message: "Task not found" });

        res.json(task);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Delete Tasks by Priority
exports.deleteTasksByPriority = async (req, res) => {
    try {
        const { priority } = req.query;
        if (!priority) return res.status(400).json({ message: "Priority is required to delete tasks" });

        const result = await Task.deleteMany({ priority });
        res.json({ message: ${result.deletedCount} task(s) deleted });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
