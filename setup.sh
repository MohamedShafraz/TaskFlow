#!/bin/bash

# Task Management Frontend - Setup Script
# This script helps set up the frontend in one go

echo "================================"
echo "Task Management Frontend Setup"
echo "================================"
echo ""

# Step 1: Check Node.js
echo "[1/4] Checking Node.js..."
if ! command -v node &> /dev/null; then
    echo "❌ Node.js not found. Please install Node.js 18+ from https://nodejs.org"
    exit 1
fi
NODE_VERSION=$(node --version)
echo "✅ Node.js $NODE_VERSION found"

# Step 2: Navigate to project
echo ""
echo "[2/4] Navigating to project..."
cd "d:\.NET\task-management-frontend" 2>/dev/null || cd "./task-management-frontend" 2>/dev/null
echo "✅ In project directory: $(pwd)"

# Step 3: Install dependencies
echo ""
echo "[3/4] Installing dependencies..."
echo "This may take a few minutes..."
npm install
if [ $? -eq 0 ]; then
    echo "✅ Dependencies installed successfully"
else
    echo "❌ Failed to install dependencies"
    exit 1
fi

# Step 4: Verify setup
echo ""
echo "[4/4] Verifying setup..."
if [ -d "node_modules" ]; then
    echo "✅ node_modules directory exists"
fi
if [ -f ".env.local" ]; then
    echo "✅ Environment configuration found"
fi

echo ""
echo "================================"
echo "✅ Setup Complete!"
echo "================================"
echo ""

echo "📚 Next Steps:"
echo "1. Ensure the backend API is running:"
echo "   cd d:\.NET\TaskManagementAPI"
echo "   dotnet run"
echo ""
echo "2. Start the frontend development server:"
echo "   npm run dev"
echo ""
echo "3. Open your browser:"
echo "   http://localhost:3000"
echo ""

echo "📖 Documentation:"
echo "- Quick Start: QUICKSTART.md"
echo "- Full Docs: README.md"
echo "- Setup Guide: ENVIRONMENT_SETUP.md"
echo "- Architecture: PROJECT_SUMMARY.md"
echo ""

echo "❓ Useful Commands:"
echo "  npm run dev          - Start development server"
echo "  npm run type-check   - Check TypeScript types"
echo "  npm run build        - Build for production"
echo "  npm start            - Start production server"
echo ""

echo "Happy coding! 🚀"
