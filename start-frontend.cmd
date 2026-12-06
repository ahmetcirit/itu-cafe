@echo off
rem Starts the React (Vite) frontend on http://localhost:5173
setlocal
cd /d "%~dp0frontend"

if not exist node_modules (
  echo Installing npm packages, first run only...
  call npm install
  if errorlevel 1 exit /b 1
)

echo.
echo  ITU Cafe frontend  -  http://localhost:5173
echo  /api calls are forwarded to the backend on port 8080
echo.

call npm run dev
