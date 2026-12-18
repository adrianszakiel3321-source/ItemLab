@echo off
setlocal
cd /d "%~dp0"
if exist ".venv\Scripts\pythonw.exe" (
  ".venv\Scripts\python.exe" -c "import sys;sys.exit(0 if sys.version_info[:2]>= (3,10) else 1)" >nul 2>nul
  if not errorlevel 1 (
    start "" ".venv\Scripts\pythonw.exe" "%~dp0desktop.py"
    exit /b
  )
)
where py >nul 2>nul
if not errorlevel 1 (
  py -3 -c "import sys;sys.exit(0 if sys.version_info[:2]>= (3,10) else 1)" >nul 2>nul
  if not errorlevel 1 (
    py -3 -c "import subprocess,sys,pathlib; subprocess.Popen([str(pathlib.Path(sys.executable).with_name('pythonw.exe')),'desktop.py'])" 2>nul
    if not errorlevel 1 exit /b
  )
)
where python >nul 2>nul
if not errorlevel 1 (
  python -c "import subprocess,sys,pathlib; assert sys.version_info[:2]>=(3,10); subprocess.Popen([str(pathlib.Path(sys.executable).with_name('pythonw.exe')),'desktop.py'])" >nul 2>nul
  if not errorlevel 1 exit /b
)
call OFFLINE.cmd
