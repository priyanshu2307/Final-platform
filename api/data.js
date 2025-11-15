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
    assignedTo: "Sarah Chen"
  },
  {
    id: "2",
    projectId: "1",
    name: "Structural design review",
    status: "Complete",
    assignedTo: "Michael Park"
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
    assignedTo: "Michael Park"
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
    assignedTo: "Sarah Chen"
  }
];

let teamMembers = [
  { id: "1", name: "Sarah Chen" },
  { id: "2", name: "Michael Park" },
  { id: "3", name: "Emily Rodriguez" },
  { id: "4", name: "David Kim" }
];

export { projects, tasks, teamMembers };



