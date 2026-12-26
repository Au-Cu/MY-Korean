@echo off
chcp 65001 >nul
cd /d "%~dp0"
for /f %%i in ('powershell -NoProfile -Command "(Get-NetIPAddress -InterfaceAlias WLAN -AddressFamily IPv4).IPAddress"') do set KOREAN_WIFI_IP=%%i
node offline.cjs
start "" /b node mobile.cjs
timeout /t 4 >nul
start "" "%~dp0手机扫码.html"
pause

