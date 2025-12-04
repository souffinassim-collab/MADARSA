@echo off
title MADARSA - Démarrage des serveurs
color 0A

echo ========================================
echo   MADARSA - Démarrage des serveurs
echo ========================================
echo.

REM Vérifier que nous sommes dans le bon dossier
if not exist "backend" (
    echo ❌ Erreur: Ce script doit être exécuté depuis la racine du projet
    echo    Dossier actuel: %CD%
    pause
    exit /b 1
)

echo 📋 Vérifications préalables...
echo.

REM Vérifier MySQL
echo 🔍 Vérification de MySQL...
sc query MySQL80 | find "RUNNING" >nul
if %ERRORLEVEL% NEQ 0 (
    echo ⚠️  MySQL n'est pas démarré
    echo.
    set /p START_MYSQL="Voulez-vous démarrer MySQL maintenant ? (O/N): "
    if /i "%START_MYSQL%"=="O" (
        echo Démarrage de MySQL...
        net start MySQL80
        if %ERRORLEVEL% EQU 0 (
            echo ✅ MySQL démarré
        ) else (
            echo ❌ Erreur lors du démarrage de MySQL
            echo    Essayez manuellement: net start MySQL80
            pause
            exit /b 1
        )
    ) else (
        echo ⚠️  Vous devez démarrer MySQL avant de continuer
        pause
        exit /b 1
    )
) else (
    echo ✅ MySQL est démarré
)

echo.
echo 📦 Vérification des dépendances...
echo.

REM Vérifier node_modules dans backend
if not exist "backend\node_modules" (
    echo 📥 Installation des dépendances backend...
    cd backend
    call npm install
    cd ..
)

REM Vérifier node_modules dans frontend
if not exist "frontend\node_modules" (
    echo 📥 Installation des dépendances frontend...
    cd frontend
    call npm install
    cd ..
)

echo.
echo 🚀 Démarrage des serveurs...
echo.
echo ⚠️  Deux fenêtres vont s'ouvrir :
echo    1. Backend (Port 4000)
echo    2. Frontend (Port 4001)
echo.
echo ⚠️  Ne fermez PAS ces fenêtres !
echo.
pause

REM Démarrer le backend dans une nouvelle fenêtre
echo Démarrage du backend...
start "MADARSA Backend" cmd /k "cd /d %CD%\backend && npm run dev"

REM Attendre un peu pour que le backend démarre
timeout /t 3 /nobreak >nul

REM Démarrer le frontend dans une nouvelle fenêtre
echo Démarrage du frontend...
start "MADARSA Frontend" cmd /k "cd /d %CD%\frontend && npm run dev"

echo.
echo ========================================
echo ✅ Serveurs démarrés !
echo ========================================
echo.
echo 📍 URLs :
echo    Backend:  http://localhost:4000
echo    Frontend: http://localhost:4001
echo.
echo 💡 Pour arrêter les serveurs, fermez les fenêtres
echo    ou appuyez sur Ctrl+C dans chaque fenêtre
echo.
pause

