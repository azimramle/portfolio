@echo off
cd /d "%~dp0"
if not exist node_modules (
  echo Installing the portfolio dependencies for the first run...
  call npm install
  if errorlevel 1 goto failed
)
echo Starting the portfolio preview. Keep this window open.
call npm run dev -- --open
goto end
:failed
echo Setup failed. Make sure Node.js is installed and try again.
:end
pause
