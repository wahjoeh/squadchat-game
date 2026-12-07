@echo off
title Squad Chat - server (tutup jendela ini untuk berhenti)
cd /d "%~dp0"
echo.
echo   SQUAD CHAT: Suggestion ^& Offering
echo   Buka di browser:  http://localhost:8800
echo   (Jangan buka alamat http://[::]:8800 - itu tidak bisa dibuka di Windows.)
echo   Tutup jendela ini untuk menghentikan game.
echo.
start "" http://localhost:8800
where python >nul 2>nul
if %errorlevel%==0 (
  python -m http.server 8800 --bind 127.0.0.1
) else (
  py -m http.server 8800 --bind 127.0.0.1
)
pause
