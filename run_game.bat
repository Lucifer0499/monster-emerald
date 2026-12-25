@echo off
title Monster Emerald - Game Launcher
cd /d "%~dp0"
echo ===================================================
echo           MONSTER EMERALD - LAUNCHER
echo ===================================================
echo.
echo Launching Monster Emerald...
echo.
start "" "http://localhost:8000"
python -m http.server 8000
if %errorlevel% neq 0 (
    echo Python server not available, opening index.html directly...
    start "" "index.html"
)
pause
