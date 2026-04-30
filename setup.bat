@echo off
REM College Discovery Platform - Quick Start Script for Windows

echo 🎓 College Discovery Platform - Quick Start
echo ===========================================
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ❌ Node.js is not installed. Please install Node.js 18+ first.
    exit /b 1
)

echo ✅ Node.js found: 
node --version
echo.

REM Setup Backend
echo 📦 Setting up Backend...
cd backend

if not exist "node_modules" (
    call npm install
) else (
    echo ✅ Backend dependencies already installed
)

REM Check if .env exists
if not exist ".env" (
    echo ⚠️  Creating .env file. Please update with your database URL:
    copy .env.example .env
    type .env
)

echo.
echo 🚀 Backend setup complete!
echo    Start backend: cd backend ^&^& npm run dev
echo.

REM Setup Frontend
cd ..\frontend

echo 📦 Setting up Frontend...

if not exist "node_modules" (
    call npm install
) else (
    echo ✅ Frontend dependencies already installed
)

echo.
echo 🚀 Frontend setup complete!
echo    Start frontend: cd frontend ^&^& npm run dev
echo.

echo ===========================================
echo ✨ Setup Complete! To run locally:
echo.
echo Terminal 1 (Backend):
echo   cd backend
echo   npm run dev
echo.
echo Terminal 2 (Frontend):
echo   cd frontend
echo   npm run dev
echo.
echo Then open: http://localhost:3000
echo ===========================================
