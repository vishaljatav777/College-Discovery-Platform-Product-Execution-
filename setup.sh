#!/bin/bash

# College Discovery Platform - Quick Start Script

echo "🎓 College Discovery Platform - Quick Start"
echo "==========================================="
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 18+ first."
    exit 1
fi

echo "✅ Node.js found: $(node --version)"
echo ""

# Setup Backend
echo "📦 Setting up Backend..."
cd backend

if [ ! -d "node_modules" ]; then
    npm install
else
    echo "✅ Backend dependencies already installed"
fi

# Check if .env exists
if [ ! -f ".env" ]; then
    echo "⚠️  Creating .env file. Please update with your database URL:"
    cp .env.example .env
    cat .env
fi

echo ""
echo "🚀 Backend setup complete!"
echo "   Start backend: cd backend && npm run dev"
echo ""

# Setup Frontend
cd ../frontend

echo "📦 Setting up Frontend..."

if [ ! -d "node_modules" ]; then
    npm install
else
    echo "✅ Frontend dependencies already installed"
fi

echo ""
echo "🚀 Frontend setup complete!"
echo "   Start frontend: cd frontend && npm run dev"
echo ""

echo "==========================================="
echo "✨ Setup Complete! To run locally:"
echo ""
echo "Terminal 1 (Backend):"
echo "  cd backend"
echo "  npm run dev"
echo ""
echo "Terminal 2 (Frontend):"
echo "  cd frontend"
echo "  npm run dev"
echo ""
echo "Then open: http://localhost:3000"
echo "==========================================="
