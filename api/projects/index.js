import { projects } from '../data.js';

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
    res.status(200).json(projects);
  } else if (req.method === 'POST') {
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
  } else {
    res.setHeader('Allow', ['GET', 'POST']);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}



