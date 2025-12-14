@echo off
SET "PATH=%PATH%;C:\Program Files\Docker\Docker\resources\bin"

echo Docker path added. Attempting to run compose...
docker compose up --build
pause
