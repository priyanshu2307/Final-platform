import express from "express";
import { tasks, projects } from "../data.js";

const router = express.Router();

// Get tasks (optionally filtered by projectId)
router.get("/", (req, res) => {
  const { projectId } = req.query;
  
  if (projectId) {
    const projectTasks = tasks.filter(t => t.projectId === projectId);
    return res.json(projectTasks);
  }
  
  res.json(tasks);
});

// Get single task
router.get("/:id", (req, res) => {
  const task = tasks.find(t => t.id === req.params.id);
  if (!task) {
    return res.status(404).json({ error: "Task not found" });
  }
  res.json(task);
});

// Create new task
router.post("/", (req, res) => {
  const { projectId, name, assignedTo } = req.body;
  
  if (!projectId || !name) {
    return res.status(400).json({ error: "Project ID and task name are required" });
  }

  // Verify project exists
  const project = projects.find(p => p.id === projectId);
  if (!project) {
    return res.status(404).json({ error: "Project not found" });
  }

  const newTask = {
    id: Date.now().toString(),
    projectId,
    name,
    status: "Incomplete",
    assignedTo: assignedTo || "Unassigned"
  };

  tasks.push(newTask);
  
  // Auto-update project progress
  updateProjectProgress(projectId);
  
  res.status(201).json(newTask);
});

// Update task
router.put("/:id", (req, res) => {
  const taskIndex = tasks.findIndex(t => t.id === req.params.id);
  
  if (taskIndex === -1) {
    return res.status(404).json({ error: "Task not found" });
  }

  const { name, status, assignedTo } = req.body;
  const task = tasks[taskIndex];

  if (name !== undefined) task.name = name;
  if (status !== undefined) {
    const wasComplete = task.status === "Complete";
    task.status = status;
    // Track completion date when task is marked as complete
    if (status === "Complete" && !wasComplete) {
      task.completedAt = new Date().toISOString();
    } else if (status !== "Complete" && wasComplete) {
      // Remove completion date if task is marked incomplete
      delete task.completedAt;
    }
  }
  if (assignedTo !== undefined) task.assignedTo = assignedTo;

  // Auto-update project progress
  updateProjectProgress(task.projectId);

  res.json(task);
});

// Delete task
router.delete("/:id", (req, res) => {
  const taskIndex = tasks.findIndex(t => t.id === req.params.id);
  
  if (taskIndex === -1) {
    return res.status(404).json({ error: "Task not found" });
  }

  const projectId = tasks[taskIndex].projectId;
  tasks.splice(taskIndex, 1);
  
  // Auto-update project progress
  updateProjectProgress(projectId);
  
  res.status(204).send();
});

// Helper function to update project progress based on tasks
function updateProjectProgress(projectId) {
  const project = projects.find(p => p.id === projectId);
  if (!project) return;

  const projectTasks = tasks.filter(t => t.projectId === projectId);
  if (projectTasks.length === 0) {
    project.progress = 0;
    return;
  }

  const completedTasks = projectTasks.filter(t => t.status === "Complete").length;
  const calculatedProgress = Math.round((completedTasks / projectTasks.length) * 100);
  
  project.progress = calculatedProgress;
  
  // Auto-update status if all tasks are complete
  if (calculatedProgress === 100) {
    project.status = "Completed";
  } else if (project.status === "Completed") {
    project.status = "In Progress";
  }
}

export default router;

