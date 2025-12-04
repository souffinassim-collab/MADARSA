@echo off
title Insertion des données de test dans MySQL
color 0A

echo ========================================
echo  Insertion des données de test dans MySQL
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
    set "MYSQL_CMD=C:\Program Files\MySQL\MySQL Server 9.5\bin\mysql.exe"
)

echo.
echo Connexion à MySQL...
echo Entrez le mot de passe root (ou appuyez sur Entrée si aucun mot de passe)
echo.

REM Lire le mot de passe sans l'afficher (si possible)
set /p MYSQL_PASSWORD="Mot de passe root: "

echo.
echo Exécution du script SQL...
echo.

if "%MYSQL_PASSWORD%"=="" (
    "%MYSQL_CMD%" -u root madarsa < "insert_test_data.sql"
) else (
    "%MYSQL_CMD%" -u root -p"%MYSQL_PASSWORD%" madarsa < "insert_test_data.sql"
)

if %ERRORLEVEL% EQU 0 (
    echo.
    echo ========================================
    echo ✅ Données insérées avec succès !
    echo ========================================
) else (
    echo.
    echo ========================================
    echo ❌ Erreur lors de l'insertion
    echo ========================================
    echo Vérifiez :
    echo - Que MySQL est démarré
    echo - Que la base "madarsa" existe
    echo - Que le fichier "insert_test_data.sql" est présent
    echo - Que les tables sont créées (migrations Prisma)
    echo - Que le mot de passe est correct
)

echo.
pause
