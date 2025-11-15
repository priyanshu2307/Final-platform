import express from "express";
import cors from "cors";
import projectsRouter from "./routes/projects.js";
import tasksRouter from "./routes/tasks.js";
import teamRouter from "./routes/team.js";

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/projects", projectsRouter);
app.use("/api/tasks", tasksRouter);
app.use("/api/team", teamRouter);

// Health check
app.get("/", (req, res) => {
  res.json({ message: "Architecture Studio Platform API" });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});



