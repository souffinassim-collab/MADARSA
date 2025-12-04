@echo off
title Accorder les permissions à pma pour la base madarsa
color 0A

echo ========================================
echo  Accorder les permissions à pma
echo  pour la base de données madarsa
echo ========================================
echo.

REM Vérifier si MySQL est dans le PATH
where mysql >nul 2>&1
if %ERRORLEVEL% NEQ 0 (
    echo ⚠️  MySQL n'est pas dans le PATH.
    echo Veuillez spécifier le chemin complet vers mysql.exe
    echo Exemple: "C:\Program Files\MySQL\MySQL Server 9.5\bin\mysql.exe"
    echo.
    set /p MYSQL_PATH="Chemin vers mysql.exe: "
    if not exist "%MYSQL_PATH%" (
        echo ❌ Le fichier "%MYSQL_PATH%" est introuvable.
        pause
        exit /b 1
    )
    set "MYSQL_CMD=%MYSQL_PATH%"
) else (
    set "MYSQL_CMD=mysql"
)

echo.
echo Connexion à MySQL en tant que root...
echo Entrez le mot de passe root (ou appuyez sur Entrée si aucun mot de passe)
echo.

REM Lire le mot de passe
set /p MYSQL_PASSWORD="Mot de passe root: "

echo.
echo Exécution de la commande SQL...
echo.

REM Créer un fichier SQL temporaire
set TEMP_SQL=%TEMP%\grant_pma_permissions.sql
(
    echo GRANT ALL PRIVILEGES ON madarsa.* TO 'pma'@'localhost';
    echo FLUSH PRIVILEGES;
    echo SHOW GRANTS FOR 'pma'@'localhost';
) > "%TEMP_SQL%"

if "%MYSQL_PASSWORD%"=="" (
    "%MYSQL_CMD%" -u root < "%TEMP_SQL%"
) else (
    "%MYSQL_CMD%" -u root -p"%MYSQL_PASSWORD%" < "%TEMP_SQL%"
)

set GRANT_RESULT=%ERRORLEVEL%

REM Supprimer le fichier temporaire
del "%TEMP_SQL%" >nul 2>&1

if %GRANT_RESULT% EQU 0 (
    echo.
    echo ========================================
    echo ✅ Permissions accordées avec succès !
    echo ========================================
    echo.
    echo 💡 Vous pouvez maintenant accéder à la base
    echo    "madarsa" dans phpMyAdmin avec l'utilisateur pma
) else (
    echo.
    echo ========================================
    echo ❌ Erreur lors de l'attribution des permissions
    echo ========================================
    echo.
    echo Vérifiez :
    echo - Que MySQL est démarré
    echo - Que vous êtes connecté en tant que root
    echo - Que le mot de passe est correct
    echo - Que la base "madarsa" existe
    echo.
    echo Si l'utilisateur 'pma' n'existe pas, créez-le d'abord :
    echo CREATE USER 'pma'@'localhost' IDENTIFIED BY 'mot_de_passe';
)

echo.
pause

