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

REM Vérifier MySQL - Essayer différents noms de service
echo 🔍 Vérification de MySQL...
set MYSQL_RUNNING=0

REM Essayer MySQL80
sc query MySQL80 2>nul | find "RUNNING" >nul
if %ERRORLEVEL% EQU 0 (
    set MYSQL_RUNNING=1
    set MYSQL_SERVICE=MySQL80
)

REM Essayer MySQL
if %MYSQL_RUNNING% EQU 0 (
    sc query MySQL 2>nul | find "RUNNING" >nul
    if %ERRORLEVEL% EQU 0 (
        set MYSQL_RUNNING=1
        set MYSQL_SERVICE=MySQL
    )
)

REM Essayer MySQL_Test
if %MYSQL_RUNNING% EQU 0 (
    sc query MySQL_Test 2>nul | find "RUNNING" >nul
    if %ERRORLEVEL% EQU 0 (
        set MYSQL_RUNNING=1
        set MYSQL_SERVICE=MySQL_Test
    )
)

if %MYSQL_RUNNING% EQU 0 (
    echo ⚠️  MySQL n'est pas démarré
    echo.
    echo 💡 Services MySQL disponibles:
    powershell -Command "Get-Service | Where-Object {$_.Name -like '*mysql*'} | Format-Table -AutoSize"
    echo.
    echo ❌ Veuillez démarrer MySQL manuellement avant de continuer
    echo    Exemple: net start MySQL_Test
    pause
    exit /b 1
) else (
    echo ✅ MySQL est démarré (Service: %MYSQL_SERVICE%)
)

echo.
echo 📦 Vérification et installation des dépendances...
echo.

REM Vérifier et installer les dépendances backend
if not exist "backend\node_modules" (
    echo 📥 Installation des dépendances backend...
    cd backend
    call npm install
    if %ERRORLEVEL% NEQ 0 (
        echo ❌ Erreur lors de l'installation des dépendances backend
        cd ..
        pause
        exit /b 1
    )
    cd ..
    echo ✅ Dépendances backend installées
) else (
    echo ✅ Dépendances backend déjà installées
)

REM Vérifier et installer les dépendances frontend
if not exist "frontend\node_modules" (
    echo 📥 Installation des dépendances frontend...
    cd frontend
    call npm install
    if %ERRORLEVEL% NEQ 0 (
        echo ❌ Erreur lors de l'installation des dépendances frontend
        cd ..
        pause
        exit /b 1
    )
    cd ..
    echo ✅ Dépendances frontend installées
) else (
    echo ✅ Dépendances frontend déjà installées
)

echo.
echo 🔧 Vérification de Prisma...
echo.

REM Vérifier si Prisma Client est généré
if not exist "backend\node_modules\.prisma\client" (
    echo 📦 Génération du client Prisma...
    cd backend
    call npx prisma generate
    if %ERRORLEVEL% NEQ 0 (
        echo ❌ Erreur lors de la génération du client Prisma
        cd ..
        pause
        exit /b 1
    )
    cd ..
    echo ✅ Client Prisma généré
) else (
    echo ✅ Client Prisma déjà généré
)

REM Vérifier le fichier .env
if not exist "backend\.env" (
    echo ⚠️  Fichier .env manquant dans backend
    echo.
    echo 💡 Création d'un fichier .env par défaut...
    echo DATABASE_URL="mysql://root@localhost:3306/madarsa" > backend\.env
    echo ✅ Fichier .env créé
    echo.
    echo ⚠️  IMPORTANT: Vérifiez que les paramètres de connexion sont corrects
    echo    Fichier: backend\.env
    pause
) else (
    echo ✅ Fichier .env existe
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
echo 💡 Appuyez sur une touche pour continuer...
pause >nul

REM Démarrer le backend dans une nouvelle fenêtre
echo Démarrage du backend...
start "MADARSA Backend (Port 4000)" cmd /k "cd /d %CD%\backend && echo 🚀 Démarrage du serveur backend... && npm run dev"

REM Attendre que le backend démarre
echo ⏳ Attente du démarrage du backend (5 secondes)...
timeout /t 5 /nobreak >nul

REM Démarrer le frontend dans une nouvelle fenêtre
echo Démarrage du frontend...
start "MADARSA Frontend (Port 4001)" cmd /k "cd /d %CD%\frontend && echo 🚀 Démarrage du serveur frontend... && npm run dev"

echo.
echo ========================================
echo ✅ Serveurs démarrés !
echo ========================================
echo.
echo 📍 URLs :
echo    Backend:  http://localhost:4000
echo    Frontend: http://localhost:4001
echo.
echo 🧪 Tests :
echo    Backend Health: http://localhost:4000/health
echo    API Students:   http://localhost:4000/api/students
echo.
echo 💡 Pour arrêter les serveurs :
echo    - Fermez les fenêtres Backend et Frontend
echo    - Ou appuyez sur Ctrl+C dans chaque fenêtre
echo.
echo 📚 Documentation :
echo    - DEMARRER_SERVEURS.md
echo    - REDEMARRER_SERVEURS.md
echo    - RESOUDRE_PROBLEMES.md
echo.
pause
