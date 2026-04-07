# Task Management Frontend

A modern, production-ready Next.js frontend for the Task Management system with Kendo UI components, complete authentication system, and comprehensive error handling.

## ✨ Features

- 🔐 **Authentication System** - Complete login/register with persistent state
- 🎨 **Kendo UI Components** - Professional UI library integration  
- 🛡️ **Error Boundary** - Network error handling without disrupting UX
- 📝 **Form Validation** - Kendo TextBox components with real-time validation
- 🔄 **State Management** - Zustand for auth, users, projects, tasks
- 🎯 **Type-Safe** - Full TypeScript support
- 📱 **Responsive Design** - Mobile-first approach
- 🚀 **Next.js 13+** - App Router with Server Components
- 🌙 **Dark Mode** - Gradient dark theme with Tailwind CSS

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── users/             # Users management page
│   ├── projects/          # Projects management page
│   ├── tasks/             # Tasks management page
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home page
│   └── globals.css        # Global styles
├── components/            # Reusable React components
│   ├── Button.tsx
│   ├── Input.tsx
│   ├── Select.tsx
│   ├── Card.tsx
│   ├── Loading.tsx
│   ├── Error.tsx
│   ├── UserForm.tsx
│   ├── UserList.tsx
│   ├── ProjectForm.tsx
│   ├── ProjectList.tsx
│   ├── TaskForm.tsx
│   └── TaskList.tsx
├── services/              # API service layer
│   ├── userService.ts
│   ├── projectService.ts
│   └── taskService.ts
├── lib/                   # Utility functions and stores
│   ├── apiClient.ts       # Axios instance
│   └── store/             # Zustand stores
│       ├── userStore.ts
│       ├── projectStore.ts
│       └── taskStore.ts
└── types/                 # TypeScript type definitions
    ├── user.ts
    ├── project.ts
    ├── task.ts
    └── index.ts
```

## Setup & Installation

### Prerequisites

- Node.js 18+ or npm 10+
- Task Management API (optional - demo mode available)

### Installation Steps

1. **Navigate to the project directory:**
   ```bash
   cd d:\.NET\task-management-frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure API URL** (if using backend):
   - Edit `.env.local`:
   ```env
   NEXT_PUBLIC_API_URL=http://localhost:5000/api
   ```

4. **Start the development server:**
   ```bash
   npm run dev
   ```

5. **Open your browser:**
   - Navigate to `http://localhost:3000`
   - Default demo credentials: `demo@example.com` / `demo123`

## 🔐 Authentication Flow

### Pages
- **Login** (`/login`) - Sign in with email/password
- **Register** (`/register`) - Create new account
- **Dashboard** (`/dashboard`) - Landing page after login
- **Protected Routes** - Users, Projects, Tasks redirect to login if not authenticated

### Features
- ✅ Form validation with real-time feedback
- ✅ Mock authentication (ready to connect to API)
- ✅ Persistent session (localStorage)
- ✅ Auto-logout functionality
- ✅ Error messages display

## 🛡️ Error Handling

### Error Boundary
Automatically catches and displays:
- **Network Errors** - Connection failures, timeouts
- **Application Errors** - React component crashes
- **Recovery** - "Refresh Page" button for user recovery

### Error Display
- User-friendly messages without disrupting workflow
- Distinguishes between error types
- Provides clear action items (refresh, retry)

## 🎨 Kendo UI Components

- **TextBox** - Form inputs with styling
- **Button** - Action buttons with loading states
- **Loader** - Loading indicators
- **Kendo Theme** - Professional default theme

## 🔄 Available Pages

### Home Page (`/`)
- Dashboard with quick links to Users, Projects, and Tasks
- Overview of the application features

### Users Management (`/users`)
- **View All Users** - Display list of all users
- **Create User** - Add new user with validation
- **Delete User** - Remove users from the system

### Projects Management (`/projects`)
- **View All Projects** - Display list of all projects
- **Create Project** - Add new project with status, dates
- **Delete Project** - Remove projects from the system

### Tasks Management (`/tasks`)
- **View All Tasks** - Display list of all tasks
- **Create Task** - Add new task with priority, status, assignments
- **Delete Task** - Remove tasks from the system

## Development

### Running Type Checks
```bash
npm run type-check
```

### Building for Production
```bash
npm run build
npm start
```

## Key Technologies

- **Next.js 16** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **React Hook Form** - Performant form handling
- **Zustand** - Lightweight state management
- **Axios** - HTTP client for API calls

## API Integration

The frontend connects to the Task Management API with the following endpoints:

### Users
- `GET /api/users` - Get all users
- `GET /api/users/{id}` - Get user by ID
- `POST /api/users` - Create user
- `PUT /api/users/{id}` - Update user
- `DELETE /api/users/{id}` - Delete user

### Projects
- `GET /api/projects` - Get all projects
- `GET /api/projects/{id}` - Get project by ID
- `POST /api/projects` - Create project
- `PUT /api/projects/{id}` - Update project
- `DELETE /api/projects/{id}` - Delete project

### Tasks
- `GET /api/tasks` - Get all tasks
- `GET /api/tasks/{id}` - Get task by ID
- `POST /api/tasks` - Create task
- `PUT /api/tasks/{id}` - Update task
- `DELETE /api/tasks/{id}` - Delete task

## Environment Variables

Create a `.env.local` file in the root directory:

```env
# API Configuration
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

## Best Practices

1. **Type Safety** - All components and services use TypeScript types
2. **Form Validation** - React Hook Form for performant validation
3. **State Management** - Zustand stores for global state
4. **Error Handling** - Graceful error display and retry mechanisms
5. **Responsive Design** - Mobile-first approach with Tailwind CSS
6. **Code Organization** - Clear separation of concerns

## Troubleshooting

### API Connection Issues
- Ensure the Backend API is running on `http://localhost:5000`
- Check the `NEXT_PUBLIC_API_URL` in `.env.local`
- Verify CORS is properly configured on the API

### TypeScript Errors
- Run `npm run type-check` to identify issues
- Ensure all types are properly imported from `@/types`

### Build Failures
- Clear the `.next` directory: `rm -rf .next`
- Reinstall dependencies: `npm install`
- Try building again: `npm run build`

## Contributing

When adding new features:
1. Create reusable components in `src/components`
2. Add types to `src/types`
3. Create services in `src/services`
4. Use Zustand stores in `src/lib/store` for state management
5. Maintain TypeScript strict mode compliance

## License

private
