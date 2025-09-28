#!/bin/bash

echo "Starting Telemedicine Web Application..."
echo

echo "Starting Web Server on port 8000..."
python3 -m http.server 8000 &
WEB_PID=$!

echo "Starting Backend API on port 3000..."
cd backend && npm start &
BACKEND_PID=$!
cd ..

echo "Starting AI Service on port 5000..."
cd ai-model && python3 app.py &
AI_PID=$!
cd ..

echo
echo "All services are starting..."
echo "Web App: http://localhost:8000"
echo "Backend API: http://localhost:3000"
echo "AI Service: http://localhost:5000"
echo
echo "Press Ctrl+C to stop all services"

# Function to cleanup on exit
cleanup() {
    echo "Stopping all services..."
    kill $WEB_PID $BACKEND_PID $AI_PID 2>/dev/null
    exit
}

# Set trap to cleanup on script exit
trap cleanup SIGINT SIGTERM

# Wait for all background processes
wait
