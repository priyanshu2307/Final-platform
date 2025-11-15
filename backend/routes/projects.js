import express from "express";
import { projects, tasks } from "../data.js";

const router = express.Router();

// Get all projects
router.get("/", (req, res) => {
  res.json(projects);
});

// Get single project
router.get("/:id", (req, res) => {
  const project = projects.find(p => p.id === req.params.id);
  if (!project) {
    return res.status(404).json({ error: "Project not found" });
  }
  res.json(project);
});

// Create new project
router.post("/", (req, res) => {
  const { name, status = "In Progress", progress = 0 } = req.body;
  
  if (!name) {
    return res.status(400).json({ error: "Project name is required" });
  }

  const newProject = {
    id: Date.now().toString(),
    name,
    status,
    progress: Math.max(0, Math.min(100, progress))
  };

  projects.push(newProject);
  res.status(201).json(newProject);
});

// Update project
router.put("/:id", (req, res) => {
  const projectIndex = projects.findIndex(p => p.id === req.params.id);
  
  if (projectIndex === -1) {
    return res.status(404).json({ error: "Project not found" });
  }

  const { name, status, progress } = req.body;
  const project = projects[projectIndex];

  if (name !== undefined) project.name = name;
  if (status !== undefined) project.status = status;
  if (progress !== undefined) {
    project.progress = Math.max(0, Math.min(100, progress));
  }

  // Auto-update progress based on tasks if all tasks are complete
  const projectTasks = tasks.filter(t => t.projectId === req.params.id);
  if (projectTasks.length > 0) {
    const completedTasks = projectTasks.filter(t => t.status === "Complete").length;
    const calculatedProgress = Math.round((completedTasks / projectTasks.length) * 100);
    
    // Only auto-update if all tasks are complete
    if (completedTasks === projectTasks.length && calculatedProgress === 100) {
      project.progress = 100;
      project.status = "Completed";
    }
  }

  res.json(project);
});

// Delete project
router.delete("/:id", (req, res) => {
  const projectIndex = projects.findIndex(p => p.id === req.params.id);
  
  if (projectIndex === -1) {
    return res.status(404).json({ error: "Project not found" });
  }

  // Also delete all tasks associated with this project
  const taskIndices = [];
  tasks.forEach((task, index) => {
    if (task.projectId === req.params.id) {
      taskIndices.push(index);
    }
  });
  
  // Delete tasks in reverse order to maintain indices
  taskIndices.reverse().forEach(index => {
    tasks.splice(index, 1);
  });

  projects.splice(projectIndex, 1);
  res.status(204).send();
});

export default router;



