@echo off
chcp 65001 >nul
title Nuestra pequeña historia
cd /d "%~dp0"
echo Iniciando Nuestra pequeña historia...
where python >nul 2>nul
if %errorlevel%==0 (
  start "" http://localhost:8000
  echo Servidor en http://localhost:8000 - cierra esta ventana para detenerlo.
  python -m http.server 8000
) else (
  echo Python no encontrado. Abriendo index.html directamente...
  start "" "%~dp0index.html"
  pause
)
