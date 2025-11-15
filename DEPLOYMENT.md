# Vercel Deployment Guide

## Quick Start

### Step 1: Prepare Your Repository

1. Make sure all files are committed:
   ```bash
   git add .
   git commit -m "Ready for Vercel deployment"
   ```

2. Push to GitHub:
   ```bash
   git push origin main
   ```

### Step 2: Deploy to Vercel

1. **Sign up/Login to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Sign in with your GitHub account

2. **Import Project**
   - Click "Add New..." → "Project"
   - Find and select your repository
   - Click "Import"

3. **Configure Project** (Vercel should auto-detect, but verify):
   - **Framework Preset**: Vite (or Other)
   - **Root Directory**: `./` (root)
   - **Build Command**: `cd frontend && npm run build`
   - **Output Directory**: `frontend/dist`
   - **Install Command**: `cd frontend && npm install`

4. **Environment Variables**: None needed for this setup

5. **Deploy**
   - Click "Deploy"
   - Wait for the build to complete (usually 1-2 minutes)

6. **Your app is live!**
   - Vercel will provide you with a URL like: `https://your-project.vercel.app`
   - Both frontend and API will work on the same domain

## Project Structure for Vercel

```
project-root/
├── api/                    # Serverless functions (auto-detected by Vercel)
│   ├── data.js
│   ├── projects/
│   │   ├── index.js        # GET /api/projects, POST /api/projects
│   │   └── [id].js         # GET /api/projects/:id, PUT, DELETE
│   ├── tasks/
│   │   ├── index.js        # GET /api/tasks, POST /api/tasks
│   │   └── [id].js         # GET /api/tasks/:id, PUT, DELETE
│   └── team/
│       └── index.js        # GET /api/team
├── frontend/               # React app
│   ├── src/
│   ├── dist/               # Build output (generated)
│   └── package.json
├── vercel.json             # Vercel configuration
└── package.json
```

## How It Works

1. **Frontend**: Vite builds the React app to `frontend/dist/`
2. **API Routes**: Vercel automatically detects files in `api/` folder and creates serverless functions
3. **Routing**: `vercel.json` handles:
   - `/api/*` → Serverless functions
   - `/*` → React SPA (index.html)

## Testing Your Deployment

After deployment, test these endpoints:

- ✅ Frontend: `https://your-project.vercel.app/`
- ✅ Projects API: `https://your-project.vercel.app/api/projects`
- ✅ Tasks API: `https://your-project.vercel.app/api/tasks?projectId=1`
- ✅ Team API: `https://your-project.vercel.app/api/team`

## Troubleshooting

### Build Fails
- Check that `frontend/package.json` has all dependencies
- Verify `frontend/dist` is in `.gitignore` (Vercel will build it)

### API Routes Not Working
- Ensure `api/` folder is in the root directory
- Check that API files export a default function
- Verify CORS headers are set in API functions

### Frontend Can't Reach API
- Check browser console for errors
- Verify API calls use `/api` (relative path)
- Check Network tab to see if requests are being made

### Data Resets
- This is expected! Data is in-memory and resets between deployments
- For persistent data, you'd need to add a database (MongoDB, PostgreSQL, etc.)

## Next Steps

1. **Custom Domain** (Optional):
   - Go to Project Settings → Domains
   - Add your custom domain

2. **Environment Variables** (If needed later):
   - Project Settings → Environment Variables
   - Add variables for production/preview/development

3. **Analytics** (Optional):
   - Enable Vercel Analytics in Project Settings

## Support

- [Vercel Documentation](https://vercel.com/docs)
- [Vercel Serverless Functions](https://vercel.com/docs/functions)
- [Vite Deployment Guide](https://vitejs.dev/guide/static-deploy.html)



