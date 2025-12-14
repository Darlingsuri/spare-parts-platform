@echo off
cd frontend

echo Installing Node dependencies...
call npm install

echo Starting Frontend Server...
call npm run dev
pause
