@echo off
setlocal EnableExtensions DisableDelayedExpansion
cd /d "%~dp0"
echo ItemLab 0.3.1 - instalator OCR
echo Zamknij poprzednie okno ItemLab przed instalacja.
if not exist "ocr_setup.py" goto unpack
if not exist "requirements.txt" goto unpack
if not exist "web\index.html" goto unpack
set "asked="
set "selected="
:scan
echo Szukam dzialajacego Pythona 3.10-3.13 x64...
for %%V in (3.12 3.11 3.13 3.10) do (
    call :probe py -%%V
    if defined selected goto install
)
call :probe python
if defined selected goto install
call :probe py -3
if defined selected goto install
for %%V in (312 311 313 310) do (
    if exist "%LocalAppData%\Programs\Python\Python%%V\python.exe" call :probe "%LocalAppData%\Programs\Python\Python%%V\python.exe"
    if defined selected goto install
    if exist "%ProgramFiles%\Python%%V\python.exe" call :probe "%ProgramFiles%\Python%%V\python.exe"
    if defined selected goto install
)
if defined asked goto missing
where py >nul 2>nul || goto missing
echo Nie znaleziono pasujacej wersji x64.
choice /C TN /N /M "Pobrac i zainstalowac Python 3.12 przez menedzer py? [T/N] "
if not "%errorlevel%"=="1" goto missing
set "asked=1"
py install 3.12
goto scan
:probe
%* -I "ocr_setup.py" --probe 2>nul | "%SystemRoot%\System32\findstr.exe" /X /C:"ITEMLAB_READY" >nul
if "%errorlevel%"=="0" set selected=%*
exit /b
:install
%selected% -I "ocr_setup.py"
if not "%errorlevel%"=="0" goto failed
if not exist ".venv\Scripts\pythonw.exe" goto failed
echo OCR gotowy. Uruchom START.cmd i wlacz LIVE.
pause
exit /b 0
:unpack
echo Rozpakuj CALY nowy ZIP do osobnego folderu i sprobuj ponownie.
goto end
:missing
echo Zainstaluj Python 3.12 x64 z https://www.python.org/downloads/windows/
echo Potem ponownie kliknij INSTALUJ_OCR.cmd.
goto end
:failed
echo Nie udalo sie zakonczyc instalacji. Wyslij ostatnie linie tego okna.
:end
echo Tryb reczny jest dostepny przez OFFLINE.cmd.
pause
exit /b 1
