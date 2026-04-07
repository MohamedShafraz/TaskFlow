# Environment Setup Guide

## Frontend Environment Setup

This guide will help you set up the Task Management Frontend.

### System Requirements

- **Node.js**: 18.0 or higher
- **npm**: 9.0 or higher (or yarn, pnpm)
- **Operating System**: Windows, macOS, or Linux
- **Browser**: Modern browser with ES2020 support

### Installation Steps

#### 1. Clone or Navigate to Project
```bash
cd .\task-management-frontend
```

#### 2. Install Dependencies
```bash
npm install
```

This will install:
- **Next.js 16** - React framework
- **React 19** - UI library
- **TypeScript** - Type checking
- **Tailwind CSS** - Styling
- **Kendo React UI** - Professional UI components
- **Axios** - HTTP client
- **React Hook Form** - Form management
- **Zustand** - State management

#### 3. Configure Environment Variables

Create or update `.env.local`:
```env
# API Configuration
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

**Note:** The `NEXT_PUBLIC_` prefix makes this variable available in the browser.

#### 4. Verify Backend API

Ensure the Task Management API is running:
```bash
# Run this in another terminal from the API project
cd .\TaskManagementAPI
dotnet run
```

The API should be accessible at `http://localhost:5000`.

#### 5. Start Development Server

```bash
npm run dev
```

Output should show:
```
> next dev
  ▲ Next.js 16.x
  - Local:        http://localhost:3000
  - Environments: .env.local

✓ Ready in 1.5s
```

#### 6. Access the Application

Open your browser and navigate to:
- **Home**: http://localhost:3000
- **Login**: http://localhost:3000/login
- **Register**: http://localhost:3000/register
- **Dashboard**: http://localhost:3000/dashboard
- **Users**: http://localhost:3000/users
- **Projects**: http://localhost:3000/projects
- **Tasks**: http://localhost:3000/tasks

### Development Workflow

#### Running Tests & Type Checks
```bash
npm run type-check
```

#### Building for Production
```bash
npm run build
npm start
```

### Troubleshooting

#### Issue: "Cannot connect to API"
- **Solution**: Verify the backend is running on port 5000
- **Check**: `curl http://localhost:5000/api/users`

#### Issue: "Port 3000 already in use"
- **Solution**: Run on different port:
  ```bash
  npm run dev -- -p 3001
  ```

#### Issue: "Types not found"
- **Solution**: Clear cache and reinstall:
  ```bash
  rm -rf node_modules .next
  npm install
  ```

#### Issue: Module import errors
- **Solution**: Check that `@/` alias is properly configured in `tsconfig.json`

### Environment File Reference

| Variable | Default | Description |
|----------|---------|-------------|
| `NEXT_PUBLIC_API_URL` | `http://localhost:5000/api` | Backend API base URL |

### Project Structure

```
.
├── src/
│   ├── app/              # Next.js App Router
│   ├── components/       # React components
│   ├── services/         # API services
│   ├── lib/              # Utilities and stores
│   └── types/            # TypeScript types
├── public/               # Static files
├── package.json          # Dependencies
├── tsconfig.json         # TypeScript config
├── tailwind.config.ts    # Tailwind CSS config
├── next.config.ts        # Next.js config
└── .env.local            # Environment variables
```

### Development Tips

1. **VS Code Extensions** (Recommended)
   - ES7+ React/Redux/React-Native snippets
   - Tailwind CSS IntelliSense
   - TypeScript Vue Plugin (Volar)

2. **Debugging**
   - Use browser DevTools (F12)
   - Check browser console for errors
   - Use VS Code debugger for server-side code

3. **Performance**
   - Next.js provides automatic code splitting
   - Images are optimized automatically
   - Use `next/image` for image optimization

### Next Steps

1. Read [QUICKSTART.md](QUICKSTART.md) for quick reference
2. Check [README.md](README.md) for detailed documentation
3. Explore the [API Integration](#api-integration) section below

### API Integration

The frontend automatically connects to these endpoints:

**Users:**
- GET `/users` - List all users
- POST `/users` - Create user
- DELETE `/users/{id}` - Delete user

**Projects:**
- GET `/projects` - List all projects
- POST `/projects` - Create project
- DELETE `/projects/{id}` - Delete project

**Tasks:**
- GET `/tasks` - List all tasks
- POST `/tasks` - Create task
- DELETE `/tasks/{id}` - Delete task

### Support & Resources

- **Next.js Docs**: https://nextjs.org/docs
- **React Docs**: https://react.dev
- **TypeScript Docs**: https://www.typescriptlang.org/docs
- **Tailwind CSS**: https://tailwindcss.com/docs
- **Zustand**: https://github.com/pmndrs/zustand
- **React Hook Form**: https://react-hook-form.com
