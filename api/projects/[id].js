import { projects, tasks } from '../data.js';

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
    const project = projects.find(p => p.id === id);
    if (!project) {
      return res.status(404).json({ error: "Project not found" });
    }
    res.status(200).json(project);
  } else if (req.method === 'PUT') {
    const projectIndex = projects.findIndex(p => p.id === id);
    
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
    const projectTasks = tasks.filter(t => t.projectId === id);
    if (projectTasks.length > 0) {
      const completedTasks = projectTasks.filter(t => t.status === "Complete").length;
      const calculatedProgress = Math.round((completedTasks / projectTasks.length) * 100);
      
      // Only auto-update if all tasks are complete
      if (completedTasks === projectTasks.length && calculatedProgress === 100) {
        project.progress = 100;
        project.status = "Completed";
      }
    }

    res.status(200).json(project);
  } else if (req.method === 'DELETE') {
    const projectIndex = projects.findIndex(p => p.id === id);
    
    if (projectIndex === -1) {
      return res.status(404).json({ error: "Project not found" });
    }

    // Also delete all tasks associated with this project
    const taskIndices = [];
    tasks.forEach((task, index) => {
      if (task.projectId === id) {
        taskIndices.push(index);
      }
    });
    
    // Delete tasks in reverse order to maintain indices
    taskIndices.reverse().forEach(index => {
      tasks.splice(index, 1);
    });

    projects.splice(projectIndex, 1);
    res.status(204).send();
  } else {
    res.setHeader('Allow', ['GET', 'PUT', 'DELETE']);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}



