import { teamMembers, tasks } from '../data.js';

export default function handler(req, res) {
  // Set CORS headers
  res.setHeader('Access-Control-Allow-Credentials', true);
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  if (req.method === 'GET') {
    const teamWithTasks = teamMembers.map(member => {
      const memberTasks = tasks.filter(t => t.assignedTo === member.name);
      return {
        id: member.id,
        name: member.name,
        role: member.role || 'Team Member',
        rating: member.rating || 0,
        tasks: memberTasks.length
      };
    });

    res.status(200).json(teamWithTasks);
  } else {
    res.setHeader('Allow', ['GET']);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}

