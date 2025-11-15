import { tasks, projects } from '../data.js';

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

export default function handler(req, res) {
  // Set CORS headers
  res.setHeader('Access-Control-Allow-Credentials', true);
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,PUT,DELETE,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  const { id } = req.query;

  if (req.method === 'GET') {
    const task = tasks.find(t => t.id === id);
    if (!task) {
      return res.status(404).json({ error: "Task not found" });
    }
    res.status(200).json(task);
  } else if (req.method === 'PUT') {
    const taskIndex = tasks.findIndex(t => t.id === id);
    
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

    res.status(200).json(task);
  } else if (req.method === 'DELETE') {
    const taskIndex = tasks.findIndex(t => t.id === id);
    
    if (taskIndex === -1) {
      return res.status(404).json({ error: "Task not found" });
    }

    const projectId = tasks[taskIndex].projectId;
    tasks.splice(taskIndex, 1);
    
    // Auto-update project progress
    updateProjectProgress(projectId);
    
    res.status(204).send();
  } else {
    res.setHeader('Allow', ['GET', 'PUT', 'DELETE']);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}

