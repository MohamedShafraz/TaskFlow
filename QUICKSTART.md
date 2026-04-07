# Quick Start Guide

## Getting Started in 5 Minutes

### 1. Prerequisites
- Node.js 18+ installed
- Task Management API running on `http://localhost:5000` (optional - demo mode available)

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

## 🔐 First Time Login

### Demo Account
Use the demo credentials to explore the application:
```
Email: demo@example.com
Password: demo123
```

### Create New Account
1. Click "Register" on the login page
2. Enter your name, email, and password (min. 6 characters)
3. Confirm your password
4. You'll be logged in automatically after registration

## 📱 Dashboard Navigation

After login, you'll see the dashboard with three main sections:

### Tasks (`/tasks`)
- View and manage your tasks
- Assign tasks to projects
- Track task status and deadlines

### Projects (`/projects`)
- Create and manage projects
- View all project details
- Track project progress

### Users (`/users`)
- Manage team members
- Create new user accounts
- View user information

## 🎯 Key Features

### ✨ Authentication
- Secure login and registration
- Session persistence (your session stays even after closing the browser)
- One-click logout

### 🛡️ Error Handling
- Network errors are caught and displayed gracefully
- Error messages don't interrupt your workflow
- "Refresh Page" button to recover from errors

### 📱 Responsive Design
- Works seamlessly on desktop, tablet, and mobile
- Dark theme support with Kendo UI
- Accessible navigation across all devices

## Common Commands

```bash
# Development server
npm run dev

# Type checking
npm run type-check

# Production build
npm run build

# Start production server
npm start

# Check for linting issues
npm run lint
```

## API Configuration

The frontend is configured to connect to the API at `http://localhost:5000/api`.

To change this, create or edit `.env.local` in the project root:
```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

**Note:** The authentication system is currently in demo mode. To connect to a real backend API, update `src/lib/store/authStore.ts` to replace the mock authentication with actual API calls.

## 📝 Available Routes

| Route | Description | Requires Auth |
|-------|-------------|---|
| `/` | Home page | No |
| `/login` | Login page | No |
| `/register` | Registration page | No |
| `/dashboard` | User dashboard | Yes |
| `/tasks` | Tasks management | Yes |
| `/projects` | Projects management | Yes |
| `/users` | Users management | Yes |

## 🔧 Troubleshooting

### Dev Server Won't Start?
```bash
# Clear cache and reinstall
rm -r node_modules package-lock.json
npm install
npm run dev
```

### TypeScript Errors?
```bash
# Run type checking
npm run type-check

# The errors will show the exact issues to fix
```

### Can't Login with Demo Account?
1. Check the browser console (F12) for error messages
2. Make sure you're on the `/login` page
3. Try creating a new account instead of using demo credentials

### Authentication Not Persisting?
1. Make sure localStorage is enabled in your browser
2. Check browser console for errors
3. Try clearing browser cache and reloading

### Network Errors?
1. Verify the API is running on `http://localhost:5000`
2. Check your internet connection
3. The error boundary will display a message - check the console for more details

## 📚 Next Steps

1. **Explore the Dashboard** - Familiarize yourself with the layout and navigation
2. **Create a Project** - Add your first project from the Projects page
3. **Add Users** - Create team members in the Users section
4. **Create Tasks** - Start creating tasks linked to your projects
5. **Connect Backend** - Update the API configuration when your backend is ready

## 💡 Pro Tips

- Your login session persists across browser restarts
- Use the demo account to test features without registration
- Dark theme is applied automatically with Kendo styling
- The app is fully responsive - test it on your mobile device

## 📖 Learn More

For detailed information about the project architecture, components, and features, see:
- [README.md](./README.md) - Complete project overview
- [PROJECT_SUMMARY.md](./PROJECT_SUMMARY.md) - Detailed architecture and structure
