@echo off
title Résolution des problèmes MADARSA
color 0A

echo ========================================
echo   Résolution automatique des problèmes
echo ========================================
echo.

REM Étape 1: Démarrer MySQL
echo [1/4] Vérification de MySQL...
sc query MySQL80 | find "RUNNING" >nul
if %ERRORLEVEL% NEQ 0 (
    echo Démarrage de MySQL...
    net start MySQL80
    timeout /t 3 /nobreak >nul
)
echo ✅ MySQL vérifié
echo.

REM Étape 2: Corriger .env
echo [2/4] Correction du fichier .env...
call npm run fix-env
echo.

REM Étape 3: Tester la connexion
echo [3/4] Test de la connexion...
call npm run test-connection
echo.

REM Étape 4: Demander si on veut régénérer Prisma
echo [4/4] Régénération de Prisma...
echo.
echo ⚠️  IMPORTANT: Arrêtez le serveur backend avant de continuer (Ctrl+C)
echo.
set /p REGEN="Voulez-vous régénérer Prisma maintenant ? (O/N): "
if /i "%REGEN%"=="O" (
    npx prisma generate
    if %ERRORLEVEL% EQU 0 (
        echo ✅ Prisma régénéré
    ) else (
        echo ⚠️  Erreur: Assurez-vous que le serveur backend est arrêté
    )
) else (
    echo ⏭️  Régénération Prisma ignorée
    echo    Exécutez manuellement: npx prisma generate
)

echo.
echo ========================================
echo ✅ Résolution terminée !
echo ========================================
echo.
echo 💡 Pour démarrer les serveurs :
echo    - Backend: npm run dev
echo    - Frontend: cd ..\frontend && npm run dev
echo.
pause






