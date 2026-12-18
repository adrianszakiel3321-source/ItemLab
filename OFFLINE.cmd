@echo off
setlocal
cd /d "%~dp0"
set "file=%~dp0web\index.html"
set "uri=file:///%file:\=/%"
for %%B in ("%ProgramFiles(x86)%\Microsoft\Edge\Application\msedge.exe" "%ProgramFiles%\Microsoft\Edge\Application\msedge.exe" "%ProgramFiles%\Google\Chrome\Application\chrome.exe") do (
 if exist "%%~B" (
  start "" "%%~B" "--app=%uri%" --window-size=1360,890
  exit /b
 )
)
start "" "%file%"
