@echo off
REM MADARSA - Script rapide de demarrage
REM Ce script demarre automatiquement tous les serveurs et dependances

title MADARSA - Demarrage rapide
color 0A

echo ========================================
echo   MADARSA - Demarrage automatique
echo ========================================
echo.

REM Verifier MySQL_Test
echo [1/5] Verification de MySQL...
sc query MySQL_Test 2>nul | find "RUNNING" >nul
if %ERRORLEVEL% NEQ 0 (
    echo MySQL n'est pas demarre. Tentative de demarrage...
    net start MySQL_Test >nul 2>&1
    if %ERRORLEVEL% EQU 0 (
        echo OK - MySQL demarre
    ) else (
        echo ERREUR - Impossible de demarrer MySQL
        echo Veuillez le demarrer manuellement: net start MySQL_Test
        pause
        exit /b 1
    )
) else (
    echo OK - MySQL est deja en cours d'execution
)

echo.
echo [2/5] Verification des dependances backend...
if not exist "backend\node_modules" (
    echo Installation des dependances backend...
    cd backend
    call npm install >nul 2>&1
    cd ..
    echo OK - Dependances backend installees
) else (
    echo OK - Dependances backend presentes
)

echo.
echo [3/5] Verification des dependances frontend...
if not exist "frontend\node_modules" (
    echo Installation des dependances frontend...
    cd frontend
    call npm install >nul 2>&1
    cd ..
    echo OK - Dependances frontend installees
) else (
    echo OK - Dependances frontend presentes
)

echo.
echo [4/5] Verification de Prisma...
if not exist "backend\node_modules\.prisma\client" (
    echo Generation du client Prisma...
    cd backend
    call npx prisma generate >nul 2>&1
    cd ..
    echo OK - Client Prisma genere
) else (
    echo OK - Client Prisma present
)

echo.
echo [5/5] Demarrage des serveurs...
echo.
echo Deux fenetres vont s'ouvrir:
echo   - Backend (Port 4000)
echo   - Frontend (Port 4001)
echo.
echo Ne fermez PAS ces fenetres!
echo.

REM Demarrer backend
start "MADARSA Backend" cmd /k "cd /d %CD%\backend && npm run dev"
timeout /t 3 /nobreak >nul

REM Demarrer frontend
start "MADARSA Frontend" cmd /k "cd /d %CD%\frontend && npm run dev"

echo.
echo ========================================
echo   SERVEURS DEMARRES !
echo ========================================
echo.
echo URLs:
echo   Backend:  http://localhost:4000
echo   Frontend: http://localhost:4001
echo.
echo Tests:
echo   http://localhost:4000/health
echo   http://localhost:4000/api/students
echo.
timeout /t 3 >nul
exit
