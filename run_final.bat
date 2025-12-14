@echo off
setlocal
echo Fixing Environment Variables...

REM Add Docker to PATH for this session only
set "PATH=%PATH%;C:\Program Files\Docker\Docker\resources\bin"

echo Docker Path added: C:\Program Files\Docker\Docker\resources\bin

echo Checking Docker version...
docker --version

echo.
echo Starting Application...
docker compose up --build

if %ERRORLEVEL% NEQ 0 (
    echo.
    echo 'docker compose' failed. Trying 'docker-compose'...
    docker-compose up --build
)

pause
