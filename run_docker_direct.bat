@echo off
echo Attempting to run via direct path...

REM Try Method 1: Docker Compose V1/Standalone
IF EXIST "C:\Program Files\Docker\Docker\resources\bin\docker-compose.exe" (
    echo Found docker-compose.exe, executing...
    "C:\Program Files\Docker\Docker\resources\bin\docker-compose.exe" up --build
    pause
    exit
)

REM Try Method 2: Docker CLI with Compose Plugin
IF EXIST "C:\Program Files\Docker\Docker\resources\bin\docker.exe" (
    echo Found docker.exe, trying 'compose' command...
    "C:\Program Files\Docker\Docker\resources\bin\docker.exe" compose up --build
    pause
    exit
)

echo Could not find Docker executables in standard locations.
echo Please ensure Docker Desktop is installed.
pause
