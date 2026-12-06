@echo off
rem Opens two windows: one for the backend, one for the frontend.
start "ITU Cafe - backend" cmd /k call "%~dp0start-backend.cmd"
start "ITU Cafe - frontend" cmd /k call "%~dp0start-frontend.cmd"

echo.
echo  Backend and frontend are starting in two new windows.
echo  Backend:  http://localhost:8080
echo  Frontend: http://localhost:5173
echo  Demo login: ahmet / ahmet123  (tables and demo data are loaded on startup)
echo.
echo  To stop both, run stop-all.cmd
