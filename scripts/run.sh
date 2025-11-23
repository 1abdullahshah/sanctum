#!/bin/bash
echo "🚀 Launching Sanctum..."

# Trap to kill child processes on exit
trap 'kill 0' SIGINT

# Start Backend
cd backend
source venv/bin/activate
uvicorn main:app --reload --port 8000 &
cd ..

# Start Frontend
cd frontend
npm run dev &
cd ..

wait
