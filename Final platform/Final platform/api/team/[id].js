import { teamMembers, tasks, projects } from '../data.js';

export default function handler(req, res) {
  res.setHeader('Access-Control-Allow-Credentials', true);
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,PUT,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  const { id } = req.query;

  if (req.method === 'GET') {
    const member = teamMembers.find(m => m.id === id);
    
    if (!member) {
      return res.status(404).json({ error: "Team member not found" });
    }

    const memberTasks = tasks.filter(t => t.assignedTo === member.name);
    
    const completedTasks = memberTasks
      .filter(t => t.status === "Complete")
      .map(t => {
        const project = projects.find(p => p.id === t.projectId);
        return {
          ...t,
          projectName: project ? project.name : "Unknown Project"
        };
      })
      .sort((a, b) => {
        if (a.completedAt && b.completedAt) {
          return new Date(b.completedAt) - new Date(a.completedAt);
        }
        return 0;
      });

    const currentTasks = memberTasks
      .filter(t => t.status === "Incomplete")
      .map(t => {
        const project = projects.find(p => p.id === t.projectId);
        return {
          ...t,
          projectName: project ? project.name : "Unknown Project"
        };
      });

    const totalTasks = memberTasks.length;
    const completedCount = completedTasks.length;
    const currentCount = currentTasks.length;
    const completionRate = totalTasks > 0 ? Math.round((completedCount / totalTasks) * 100) : 0;

    const projectIds = [...new Set(memberTasks.map(t => t.projectId))];
    const avgTasksPerProject = projectIds.length > 0 ? (totalTasks / projectIds.length).toFixed(1) : 0;

    res.status(200).json({
      ...member,
      stats: {
        totalTasks,
        completedTasks: completedCount,
        currentTasks: currentCount,
        completionRate,
        avgTasksPerProject,
        projectsInvolved: projectIds.length
      },
      completedTasks,
      currentTasks
    });
  } else if (req.method === 'PUT') {
    const memberIndex = teamMembers.findIndex(m => m.id === id);
    
    if (memberIndex === -1) {
      return res.status(404).json({ error: "Team member not found" });
    }

    const { rating } = req.body;
    if (rating !== undefined) {
      const validRating = Math.max(0, Math.min(5, parseFloat(rating)));
      teamMembers[memberIndex].rating = validRating;
    }

    res.status(200).json(teamMembers[memberIndex]);
  } else {
    res.setHeader('Allow', ['GET', 'PUT']);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}

