@echo off
chcp 65001 >nul
setlocal EnableExtensions
cd /d "%~dp0"
title Ultron AI - установка
if not exist "dist\Ultron AI.exe" (
  echo Не найден dist\Ultron AI.exe. Сначала запустите build.bat.
  pause
  exit /b 1
)
set "DEST=%LOCALAPPDATA%\Programs\Ultron AI"
echo Устанавливаю в: %DEST%
if not exist "%DEST%" mkdir "%DEST%"
copy /y "dist\Ultron AI.exe" "%DEST%\Ultron AI.exe" >nul
if not exist "%DEST%\.env" (
  if exist "dist\.env" ( copy /y "dist\.env" "%DEST%\.env" >nul ) else copy /y ".env.example" "%DEST%\.env" >nul
)
copy /y "README.md" "%DEST%\README.md" >nul
powershell -NoProfile -Command "$s=New-Object -ComObject WScript.Shell; foreach($p in @([Environment]::GetFolderPath('Desktop'),[Environment]::GetFolderPath('Programs'))){ $l=$s.CreateShortcut((Join-Path $p 'Ultron AI.lnk')); $l.TargetPath='%DEST%\Ultron AI.exe'; $l.WorkingDirectory='%DEST%'; $l.IconLocation='%DEST%\Ultron AI.exe,0'; $l.Description='Ultron AI'; $l.Save() }"
echo.
echo ГОТОВО! Ярлык Ultron AI создан на рабочем столе и в меню Пуск.
echo Удалить программу: UNINSTALL.bat
start "" "%DEST%\Ultron AI.exe"
pause
exit /b 0
