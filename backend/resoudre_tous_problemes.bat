@echo off
title MADARSA - Résolution automatique des problèmes
color 0B

echo ========================================
echo   MADARSA - Résolution automatique
echo   des problèmes de connexion
echo ========================================
echo.

REM Vérifier MySQL
echo [1/5] Vérification de MySQL...
sc query MySQL80 | find "RUNNING" >nul
if %ERRORLEVEL% NEQ 0 (
    echo ⚠️  MySQL n'est pas démarré
    echo Démarrage de MySQL...
    net start MySQL80
    if %ERRORLEVEL% EQU 0 (
        echo ✅ MySQL démarré
        timeout /t 2 /nobreak >nul
    ) else (
        echo ❌ Impossible de démarrer MySQL automatiquement
        echo    Veuillez le démarrer manuellement: net start MySQL80
        pause
        exit /b 1
    )
) else (
    echo ✅ MySQL est démarré
)

echo.
echo [2/5] Correction du fichier .env...
call npm run fix-env
if %ERRORLEVEL% NEQ 0 (
    echo ⚠️  Erreur lors de la correction du .env
)

echo.
echo [3/5] Test de la connexion MySQL...
call npm run test-connection
if %ERRORLEVEL% NEQ 0 (
    echo ⚠️  Problème de connexion détecté
    echo.
    echo Tentative de correction automatique...
    
    REM Créer un script SQL temporaire pour tester différentes configurations
    set TEMP_SQL=%TEMP%\test_mysql_connection.sql
    (
        echo SELECT 'Connexion réussie' AS status;
    ) > "%TEMP_SQL%"
    
    REM Tester avec root sans mot de passe
    mysql -u root < "%TEMP_SQL%" >nul 2>&1
    if %ERRORLEVEL% EQU 0 (
        echo ✅ Connexion réussie avec root (sans mot de passe)
        del "%TEMP_SQL%" >nul 2>&1
        goto :grant_permissions
    )
    
    echo.
    echo Veuillez entrer le mot de passe root pour continuer:
    set /p MYSQL_PASS="Mot de passe root: "
    
    if not "%MYSQL_PASS%"=="" (
        mysql -u root -p"%MYSQL_PASS%" < "%TEMP_SQL%" >nul 2>&1
        if %ERRORLEVEL% EQU 0 (
            echo ✅ Connexion réussie avec mot de passe
            REM Mettre à jour .env avec le mot de passe
            (
                echo DATABASE_URL="mysql://root:%MYSQL_PASS%@localhost:3306/madarsa"
            ) > .env
            echo ✅ Fichier .env mis à jour
        )
    )
    
    del "%TEMP_SQL%" >nul 2>&1
)

:grant_permissions
echo.
echo [4/5] Attribution des permissions à pma...
set TEMP_SQL=%TEMP%\grant_pma.sql
(
    echo GRANT ALL PRIVILEGES ON madarsa.* TO 'pma'@'localhost';
    echo FLUSH PRIVILEGES;
) > "%TEMP_SQL%"

REM Essayer sans mot de passe
mysql -u root < "%TEMP_SQL%" >nul 2>&1
if %ERRORLEVEL% EQU 0 (
    echo ✅ Permissions accordées à pma
    del "%TEMP_SQL%" >nul 2>&1
    goto :regenerate_prisma
)

REM Si échec, demander le mot de passe
if exist "%TEMP_SQL%" (
    if defined MYSQL_PASS (
        mysql -u root -p"%MYSQL_PASS%" < "%TEMP_SQL%" >nul 2>&1
        if %ERRORLEVEL% EQU 0 (
            echo ✅ Permissions accordées à pma
        )
    ) else (
        echo ⚠️  Impossible d'accorder les permissions automatiquement
        echo    Exécutez manuellement: grant_permissions.bat
    )
    del "%TEMP_SQL%" >nul 2>&1
)

:regenerate_prisma
echo.
echo [5/5] Régénération du client Prisma...
echo ⚠️  Assurez-vous que le serveur backend est arrêté (Ctrl+C)
echo.
pause

npx prisma generate
if %ERRORLEVEL% EQU 0 (
    echo ✅ Client Prisma régénéré
) else (
    echo ⚠️  Erreur lors de la régénération Prisma
    echo    Assurez-vous que le serveur backend est arrêté
)

echo.
echo ========================================
echo ✅ Résolution terminée !
echo ========================================
echo.
echo 📋 Prochaines étapes :
echo    1. Démarrez le backend : npm run dev
echo    2. Démarrez le frontend : cd ..\frontend && npm run dev
echo    3. Ouvrez http://localhost:5173
echo.
pause






