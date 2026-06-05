#!/bin/bash

# Matchmaker MVP Setup Script
# This script sets up both frontend and backend for local development

echo "🚀 Setting up Matchmaker MVP..."

# Backend Setup
echo ""
echo "📦 Setting up Backend..."
cd server

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
  echo "Installing backend dependencies..."
  npm install
else
  echo "Backend dependencies already installed"
fi

# Create .env file if it doesn't exist
if [ ! -f ".env" ]; then
  echo "Creating .env file..."
  cp .env.example .env
  echo "⚠️  Please add your OPENAI_API_KEY to server/.env"
fi

cd ..

# Frontend Setup
echo ""
echo "📦 Setting up Frontend..."
cd client

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
  echo "Installing frontend dependencies..."
  npm install
else
  echo "Frontend dependencies already installed"
fi

cd ..

echo ""
echo "✅ Setup complete!"
echo ""
echo "📝 Next steps:"
echo "1. Add your OPENAI_API_KEY to server/.env"
echo "2. In one terminal, run: cd server && npm run dev"
echo "3. In another terminal, run: cd client && npm run dev"
echo "4. Open http://localhost:5173 in your browser"
echo ""
echo "🔑 Demo Credentials:"
echo "   Email: demo@matchmaker.com"
echo "   Password: demo123"
