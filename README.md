# Architecture Studio Platform

A functional prototype for managing architecture studio projects, tasks, and team members.

## Features

- **Project Dashboard**: View, create, edit, and delete projects with progress tracking
- **Task Management**: Manage tasks within projects with automatic progress calculation
- **Team Overview**: Monitor team member workload with color-coded capacity indicators

## Tech Stack

- **Frontend**: React 18, Vite, Tailwind CSS, React Router
- **Backend**: Vercel Serverless Functions (Node.js)
- **Data Storage**: In-memory (resets on serverless function restart)
- **Deployment**: Vercel (Full-stack deployment)

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Backend Setup**:
   ```bash
   cd backend
   npm install
   npm start
   ```
   The backend server will run on `http://localhost:3001`

2. **Frontend Setup** (in a new terminal):
   ```bash
   cd frontend
   npm install
   npm run dev
   ```
   The frontend will run on `http://localhost:3000`

### Usage

1. Open your browser and navigate to `http://localhost:3000`
2. View projects on the dashboard
3. Click on a project to view and manage its tasks
4. Navigate to the Team page to see workload distribution

## Project Structure

```
├── api/                 # Vercel serverless functions
│   ├── data.js          # In-memory data store
│   ├── projects/        # Project API endpoints
│   ├── tasks/           # Task API endpoints
│   └── team/            # Team API endpoint
├── frontend/
│   ├── src/
│   │   ├── components/  # Reusable UI components
│   │   ├── pages/       # Page components
│   │   ├── api.js       # API client functions
│   │   └── App.jsx      # Main app component
│   └── ...
├── backend/             # Legacy Express backend (for local dev)
├── vercel.json          # Vercel configuration
└── README.md
```

## API Endpoints

- `GET /api/projects` - Get all projects
- `POST /api/projects` - Create a new project
- `PUT /api/projects/:id` - Update a project
- `DELETE /api/projects/:id` - Delete a project
- `GET /api/tasks?projectId=:id` - Get tasks for a project
- `POST /api/tasks` - Create a new task
- `PUT /api/tasks/:id` - Update a task
- `DELETE /api/tasks/:id` - Delete a task
- `GET /api/team` - Get team overview with task counts

## Features in Detail

### Project Dashboard
- Display all projects with status and progress bars
- Add new projects with custom name, status, and progress
- Edit project details
- Delete projects (also deletes associated tasks)
- Click on a project to view its tasks

### Task Management
- View all tasks for a project
- Toggle task completion status
- Add new tasks with optional assignment
- Delete tasks
- Automatic progress calculation when tasks are completed
- Visual indicators for completed tasks (strikethrough, green check)

### Team Overview
- View all team members
- See task count per member
- Color-coded capacity bars:
  - Green: 0-3 tasks (Low workload)
  - Yellow: 4-6 tasks (Medium workload)
  - Red: 7+ tasks (High workload)

## Deployment to Vercel

### Prerequisites
- GitHub account
- Vercel account (free tier works)

### Steps

1. **Push your code to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin <your-github-repo-url>
   git push -u origin main
   ```

2. **Deploy to Vercel**
   - Go to [vercel.com](https://vercel.com) and sign in with GitHub
   - Click "Add New..." → "Project"
   - Import your GitHub repository
   - Vercel will auto-detect the configuration from `vercel.json`
   - Click "Deploy"

3. **That's it!** Your app will be live at `https://your-project.vercel.app`

### Vercel Configuration
- The `vercel.json` file configures:
  - Frontend build from `frontend/` directory
  - API routes from `api/` directory
  - Automatic routing for SPA and API endpoints

### Local Development
For local development, you can still use the Express backend:
```bash
cd backend
npm install
npm start
```

Then run the frontend separately:
```bash
cd frontend
npm install
npm run dev
```

## Notes

- Data is stored in-memory and will reset when serverless functions restart
- Project progress automatically updates when tasks are completed
- All tasks are deleted when their parent project is deleted
- On Vercel, data persists during the function's lifetime but resets between deployments

