@echo off
cd /d "%~dp0"
echo.
echo   습관 챌린지 - http://localhost:5173
echo   브라우저에서 위 주소로 접속하세요. 종료하려면 이 창에서 Ctrl+C
echo.
python -m http.server 5173
