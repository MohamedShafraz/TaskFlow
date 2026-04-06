#!/usr/bin/env powershell

# Task Management Frontend - Setup Script
# This script helps set up the frontend in one go

Write-Host "================================" -ForegroundColor Cyan
Write-Host "Task Management Frontend Setup" -ForegroundColor Cyan
Write-Host "================================" -ForegroundColor Cyan
Write-Host ""

# Step 1: Check Node.js
Write-Host "[1/4] Checking Node.js..." -ForegroundColor Yellow
$nodeVersion = node --version 2>$null
if ($null -eq $nodeVersion) {
    Write-Host "❌ Node.js not found. Please install Node.js 18+ from https://nodejs.org" -ForegroundColor Red
    exit 1
} else {
    Write-Host "✅ Node.js $nodeVersion found" -ForegroundColor Green
}

# Step 2: Navigate to project
Write-Host ""
Write-Host "[2/4] Navigating to project..." -ForegroundColor Yellow
cd "d:\.NET\task-management-frontend"
Write-Host "✅ In project directory: $(Get-Location)" -ForegroundColor Green

# Step 3: Install dependencies
Write-Host ""
Write-Host "[3/4] Installing dependencies..." -ForegroundColor Yellow
Write-Host "This may take a few minutes..." -ForegroundColor Gray
npm install
if ($LASTEXITCODE -eq 0) {
    Write-Host "✅ Dependencies installed successfully" -ForegroundColor Green
} else {
    Write-Host "❌ Failed to install dependencies" -ForegroundColor Red
    exit 1
}

# Step 4: Verify setup
Write-Host ""
Write-Host "[4/4] Verifying setup..." -ForegroundColor Yellow
if (Test-Path "node_modules") {
    Write-Host "✅ node_modules directory exists" -ForegroundColor Green
}
if (Test-Path ".next" -ErrorAction SilentlyContinue) {
    Write-Host "✅ Next.js cache found" -ForegroundColor Green
}
if (Test-Path ".env.local") {
    Write-Host "✅ Environment configuration found" -ForegroundColor Green
}

Write-Host ""
Write-Host "================================" -ForegroundColor Cyan
Write-Host "✅ Setup Complete!" -ForegroundColor Green
Write-Host "================================" -ForegroundColor Cyan
Write-Host ""

Write-Host "📚 Next Steps:" -ForegroundColor Cyan
Write-Host "1. Ensure the backend API is running:" -ForegroundColor White
Write-Host "   cd d:\.NET\TaskManagementAPI" -ForegroundColor Gray
Write-Host "   dotnet run" -ForegroundColor Gray
Write-Host ""
Write-Host "2. Start the frontend development server:" -ForegroundColor White
Write-Host "   npm run dev" -ForegroundColor Gray
Write-Host ""
Write-Host "3. Open your browser:" -ForegroundColor White
Write-Host "   http://localhost:3000" -ForegroundColor Gray
Write-Host ""

Write-Host "📖 Documentation:" -ForegroundColor Cyan
Write-Host "- Quick Start: QUICKSTART.md" -ForegroundColor Green
Write-Host "- Full Docs: README.md" -ForegroundColor Green
Write-Host "- Setup Guide: ENVIRONMENT_SETUP.md" -ForegroundColor Green
Write-Host "- Architecture: PROJECT_SUMMARY.md" -ForegroundColor Green
Write-Host ""

Write-Host "❓ Useful Commands:" -ForegroundColor Cyan
Write-Host "  npm run dev          - Start development server" -ForegroundColor White
Write-Host "  npm run type-check   - Check TypeScript types" -ForegroundColor White
Write-Host "  npm run build        - Build for production" -ForegroundColor White
Write-Host "  npm start            - Start production server" -ForegroundColor White
Write-Host ""

Write-Host "Happy coding! 🚀" -ForegroundColor Green
