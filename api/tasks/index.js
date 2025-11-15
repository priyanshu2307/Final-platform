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
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,PUT,DELETE,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  if (req.method === 'GET') {
    const { projectId } = req.query;
    
    if (projectId) {
      const projectTasks = tasks.filter(t => t.projectId === projectId);
      return res.status(200).json(projectTasks);
    }
    
    res.status(200).json(tasks);
  } else if (req.method === 'POST') {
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
  } else {
    res.setHeader('Allow', ['GET', 'POST']);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}



