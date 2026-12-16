@echo off
chcp 65001 >nul
setlocal EnableExtensions
set "DEST=%LOCALAPPDATA%\Programs\Ultron AI"
taskkill /im "Ultron AI.exe" /f >nul 2>nul
del "%USERPROFILE%\Desktop\Ultron AI.lnk" >nul 2>nul
del "%APPDATA%\Microsoft\Windows\Start Menu\Programs\Ultron AI.lnk" >nul 2>nul
reg delete "HKCU\Software\Microsoft\Windows\CurrentVersion\Run" /v "Ultron AI" /f >nul 2>nul
echo Ярлыки удалены. Папка %DEST% с настройками и памятью оставлена.
echo Чтобы удалить и её: rmdir /s /q "%DEST%"
pause
