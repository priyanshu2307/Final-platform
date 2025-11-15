import express from "express";
import { teamMembers, tasks, projects } from "../data.js";

const router = express.Router();

router.get("/", (req, res) => {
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

  res.json(teamWithTasks);
});

router.get("/:id", (req, res) => {
  const { id } = req.params;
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

  res.json({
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
});

router.put("/:id", (req, res) => {
  const { id } = req.params;
  const memberIndex = teamMembers.findIndex(m => m.id === id);
  
  if (memberIndex === -1) {
    return res.status(404).json({ error: "Team member not found" });
  }

  const { rating } = req.body;
  if (rating !== undefined) {
    const validRating = Math.max(0, Math.min(5, parseFloat(rating)));
    teamMembers[memberIndex].rating = validRating;
  }

  res.json(teamMembers[memberIndex]);
});

export default router;

