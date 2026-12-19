@echo off
setlocal
cd /d "%~dp0" || exit /b 1
set "RUNTIME=%USERPROFILE%\.cache\codex-runtimes\codex-primary-runtime\dependencies"
if exist "%RUNTIME%\node\bin\node.exe" set "PATH=%RUNTIME%\node\bin;%PATH%"
if exist "%RUNTIME%\native\git\cmd\git.exe" set "PATH=%RUNTIME%\native\git\cmd;%PATH%"
if not exist ".git" goto missing
git --version >nul 2>&1 || goto missing
node -e "require('node:sqlite'); if (Number(process.versions.node.split('.')[0]) < 24) process.exit(1)" >nul 2>&1 || goto missing
node "beta\server.mjs" --open
if errorlevel 1 pause
exit /b
:missing
echo Open the development checkout with Git and Node.js 24 or later available.
pause
exit /b 1
