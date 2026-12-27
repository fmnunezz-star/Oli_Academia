@echo off
chcp 65001 >nul
title Simply Olivia - Piano Interactivo para iPad
cd /d "%~dp0"
if not exist "dist\index.html" (
  echo Compilando Simply Olivia por primera vez...
  call npm.cmd run build
)
start "" "http://localhost:8080"
node server\index.mjs
pause
