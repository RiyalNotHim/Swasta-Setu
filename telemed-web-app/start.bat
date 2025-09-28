@echo off
echo Starting Telemedicine Web Application...
echo.

echo Starting Web Server on port 8000...
start "Web Server" cmd /k "python -m http.server 8000"

echo Starting Backend API on port 3000...
start "Backend API" cmd /k "cd backend && npm start"

echo Starting AI Service on port 5000...
start "AI Service" cmd /k "cd ai-model && python app.py"

echo.
echo All services are starting...
echo Web App: http://localhost:8000
echo Backend API: http://localhost:3000
echo AI Service: http://localhost:5000
echo.
echo Press any key to exit...
pause > nul
