#!/bin/bash
set -e
echo "🛡️  Initializing Sanctum..."

# Backend Setup
echo "🐍 Setting up Python Backend..."
cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
cd ..

# Frontend Setup
echo "⚛️  Setting up React Frontend..."
cd frontend
npm install
cd ..

echo "✅ Setup Complete! Run ./scripts/run.sh to start."
