# Quick Start Guide

## Getting Started in 5 Minutes

### 1. Prerequisites
- Ensure the Task Management API is running on `http://localhost:5000`
- Have Node.js 18+ installed

### 2. Install Dependencies
```bash
cd d:\.NET\task-management-frontend
npm install
```

### 3. Start Development Server
```bash
npm run dev
```

### 4. Open in Browser
Navigate to `http://localhost:3000`

## Project Features

### Users Management
- Create new users with email validation
- View all users in the system
- Delete users with confirmation

### Projects Management  
- Create projects with status tracking (Active, Completed, OnHold)
- Set project start and end dates
- Manage project descriptions
- Delete projects

### Tasks Management
- Create tasks with priority levels (Low, Medium, High, Critical)
- Assign tasks to users
- Link tasks to projects
- Track task status (Pending, InProgress, Completed, Cancelled)
- Set due dates for tasks

## Common Commands

```bash
# Development
npm run dev

# Type checking
npm run type-check

# Production build
npm run build

# Start production server
npm start
```

## API Configuration

The frontend is configured to connect to the API at `http://localhost:5000/api`.

To change this, edit `.env.local`:
```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

## Next Steps

1. Browse to the Users page and create your first user
2. Navigate to Projects and create a project
3. Go to Tasks and create a task assigned to a user in your project
4. View all your data organized across the three main sections

## Support

For issues or questions:
1. Check that the API is running
2. Verify the API URL in `.env.local`
3. Check browser console for errors (F12)
4. Review the README.md for detailed information
