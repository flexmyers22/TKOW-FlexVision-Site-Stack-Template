@echo off
cd /d "%~dp0"
py -3 server.py --store "%USERPROFILE%\FlexVision\Store" --domain https://www.flexvision.pro
if errorlevel 1 pause
