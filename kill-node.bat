@echo off
echo ================================
echo Heroes API - Terminar Procesos
echo ================================
echo.
echo Cerrando procesos de Node.js...

taskkill /F /IM node.exe 2>nul
taskkill /F /IM npm.cmd 2>nul
taskkill /F /IM nest-cli 2>nul

echo Procesos terminados.
echo.
echo Ahora puedes ejecutar: npm run dev
echo.
pause