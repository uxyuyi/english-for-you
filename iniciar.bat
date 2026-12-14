@echo off
cd /d "%~dp0"
echo Abriendo English for you en http://localhost:8000
echo Deja esta ventana abierta mientras practicas. Cierrala para apagar el servidor.
start "" http://localhost:8000
call npx.cmd --yes http-server -p 8000 -c-1 || python -m http.server 8000
pause
