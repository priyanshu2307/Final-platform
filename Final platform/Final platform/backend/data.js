// In-memory data store

let projects = [
  {
    id: "1",
    name: "Modern Office Complex",
    status: "In Progress",
    progress: 65
  },
  {
    id: "2",
    name: "Residential Tower",
    status: "In Progress",
    progress: 30
  },
  {
    id: "3",
    name: "Community Center",
    status: "Completed",
    progress: 100
  }
];

let tasks = [
  {
    id: "1",
    projectId: "1",
    name: "Initial site survey",
    status: "Complete",
    assignedTo: "Sarah Chen",
    completedAt: "2024-01-15T10:30:00Z"
  },
  {
    id: "2",
    projectId: "1",
    name: "Structural design review",
    status: "Complete",
    assignedTo: "Michael Park",
    completedAt: "2024-01-18T14:20:00Z"
  },
  {
    id: "3",
    projectId: "1",
    name: "MEP systems design",
    status: "Incomplete",
    assignedTo: "Emily Rodriguez"
  },
  {
    id: "4",
    projectId: "1",
    name: "Client presentation",
    status: "Incomplete",
    assignedTo: "Sarah Chen"
  },
  {
    id: "5",
    projectId: "2",
    name: "Foundation planning",
    status: "Complete",
    assignedTo: "Michael Park",
    completedAt: "2024-01-20T09:15:00Z"
  },
  {
    id: "6",
    projectId: "2",
    name: "Floor plan design",
    status: "Incomplete",
    assignedTo: "Emily Rodriguez"
  },
  {
    id: "7",
    projectId: "2",
    name: "Material selection",
    status: "Incomplete",
    assignedTo: "David Kim"
  },
  {
    id: "8",
    projectId: "3",
    name: "Final inspection",
    status: "Complete",
    assignedTo: "Sarah Chen",
    completedAt: "2024-01-22T16:45:00Z"
  }
];

let teamMembers = [
  { id: "1", name: "Sarah Chen", rating: 4.8, role: "Senior Architect" },
  { id: "2", name: "Michael Park", rating: 4.6, role: "Structural Engineer" },
  { id: "3", name: "Emily Rodriguez", rating: 4.7, role: "MEP Designer" },
  { id: "4", name: "David Kim", rating: 4.5, role: "Project Manager" }
];

export { projects, tasks, teamMembers };

