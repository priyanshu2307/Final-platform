import express from "express";
import { teamMembers, tasks } from "../data.js";

const router = express.Router();

// Get team overview with task counts
router.get("/", (req, res) => {
  const teamWithTasks = teamMembers.map(member => {
    const memberTasks = tasks.filter(t => t.assignedTo === member.name);
    return {
      ...member,
      tasks: memberTasks.length
    };
  });

  res.json(teamWithTasks);
});

export default router;



