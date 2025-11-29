# Vercel Deployment Guide

This guide walks you through deploying the Attendance Management System to Vercel.

## Prerequisites

- Vercel account (free at https://vercel.com)
- MongoDB Atlas account with a connection string
- Git repository (GitHub, GitLab, or Bitbucket)

## Deployment Steps

### 1. Push Code to GitHub

```bash
git init
git add .
git commit -m "Initial commit: Attendance Management System"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/attendance-system.git
git push -u origin main
```

### 2. Create Vercel Project

**Option A: Using Vercel Dashboard**
1. Go to https://vercel.com/dashboard
2. Click "Add New" → "Project"
3. Select your Git repository
4. Click "Import"

**Option B: Using Vercel CLI**
```bash
npm i -g vercel
vercel
```

### 3. Configure Environment Variables

In Vercel Dashboard:
1. Go to your project settings
2. Click "Environment Variables"
3. Add the following variables:

```
MONGO_URI=your_mongodb_atlas_connection_string_here
CLIENT_URL=your_vercel_deployed_url
```

**Getting MongoDB Atlas URI:**
1. Go to MongoDB Atlas (https://cloud.mongodb.com)
2. Click "Connect" on your cluster
3. Choose "Drivers"
4. Copy the connection string
5. Replace `<password>` with your database user password

### 4. Build Configuration

The `vercel.json` file is already configured. It will:
- Build the backend Node.js server
- Build the frontend React app
- Route `/api/*` requests to the backend
- Serve the React app on all other routes

### 5. Deploy

Simply push to your main branch:
```bash
git push origin main
```

Vercel will automatically detect the changes and deploy.

## Deployment Structure

```
Vercel Deployment:
├── Backend (Node.js/Express)
│   ├── /api/students - Student management
│   ├── /api/attendance - Attendance marking
│   └── /api/attendance/report/summary - Reports
│
└── Frontend (React)
    ├── Student Management Page
    ├── Mark Attendance Page
    └── Attendance Report Page
```

## After Deployment

### Update Frontend API URL

In Vercel project settings, add environment variable:
```
VITE_API_URL=https://your-project.vercel.app/api
```

Then redeploy:
```bash
vercel redeploy
```

## Troubleshooting

### Backend not connecting to MongoDB
- Verify `MONGO_URI` environment variable is set correctly
- Check MongoDB Atlas IP whitelist includes 0.0.0.0/0
- Ensure database user has correct permissions

### Frontend showing API errors
- Check browser console for CORS errors
- Verify `CLIENT_URL` is set correctly in backend
- Ensure frontend is using correct API URL

### Build failing
- Check Vercel build logs
- Ensure `package.json` has all required dependencies
- Run `npm install` locally to verify no dependency issues

## Production Best Practices

1. **Environment Variables**: Never commit `.env` files
2. **Error Handling**: Check Vercel logs regularly
3. **Monitoring**: Set up email notifications in Vercel
4. **Database Backups**: Enable MongoDB Atlas automated backups
5. **Security**: Restrict MongoDB Atlas access by IP if possible

## Database Management

### Backup Data
```bash
# Local backup
mongodump --uri "your_connection_string" --out ./backup
```

### View Collections
```bash
# Connect to Atlas CLI
mongosh "your_connection_string"

# List all databases
show dbs

# Use your database
use attendance

# View collections
show collections

# Query data
db.students.find()
db.attendances.find()
```

## Scaling

As your application grows:
- MongoDB Atlas allows scaling to larger clusters
- Vercel automatically scales serverless functions
- Consider adding caching for reports
- Monitor database query performance

## Need Help?

- Vercel Docs: https://vercel.com/docs
- MongoDB Atlas Docs: https://docs.atlas.mongodb.com
- Express.js Docs: https://expressjs.com
- React Docs: https://react.dev
