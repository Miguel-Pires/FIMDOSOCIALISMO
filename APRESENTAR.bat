@echo off
chcp 65001 >nul
cd /d "%~dp0"
title Fim do Socialismo - Apresentacao
if exist "runtime\node.exe" (
  "runtime\node.exe" "scripts\serve.mjs" --open
) else (
  node "scripts\serve.mjs" --open
)
if errorlevel 1 (
  echo.
  echo Nao foi possivel iniciar. Consulte README.md.
  pause
)
