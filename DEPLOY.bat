@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo ============================================
echo   SNAP SEMPOI - BUILD ^& DEPLOY
echo ============================================
echo.
echo PERINGATAN: naikkan "version" dalam package.json dahulu
echo untuk setiap kemas kini (contoh 2.2.0 -^> 2.2.1).
echo.
set PROJECT=empty-da840
set /p P=Firebase project [tekan Enter = %PROJECT%]:
if not "%P%"=="" set PROJECT=%P%
echo.
echo [1/2] Build (src -^> public + backup versi)...
node src\build.js
if errorlevel 1 (
  echo.
  echo BUILD GAGAL - deploy dibatalkan.
  pause
  exit /b 1
)
echo.
echo [2/2] Deploy Hosting ke %PROJECT%...
call firebase deploy --only hosting --project %PROJECT%
echo.
echo Semak: https://%PROJECT%.web.app/version.json
pause
