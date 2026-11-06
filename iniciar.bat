@echo off
chcp 65001 >nul
title MAXIFARMA - Servidor de desarrollo
cd /d "%~dp0"

if not exist "package.json" (
  echo [ERROR] Este archivo debe estar en la misma carpeta que package.json.
  pause
  exit /b 1
)

where node >/dev/null 2>nul
if errorlevel 1 (
  echo [ERROR] Node.js no esta instalado.
  echo Descarga la version LTS en https://nodejs.org, instalala y vuelve a abrir este archivo.
  start "" "https://nodejs.org"
  pause
  exit /b 1
)

echo Node.js encontrado:
node -v

if not exist "node_modules" (
  echo.
  echo Instalando dependencias, esto puede tardar unos minutos...
  call npm install
  if errorlevel 1 (
    echo [ERROR] Fallo la instalacion. Toma una captura de esta ventana.
    pause
    exit /b 1
  )
)

echo.
echo Iniciando el sitio. Se abrira el navegador en http://localhost:3000
echo NO cierres esta ventana mientras uses el sitio. Para detenerlo presiona Ctrl+C.
echo.
start "" cmd /c "timeout /t 8 >/dev/null & start http://localhost:3000"
call npm run dev
pause
