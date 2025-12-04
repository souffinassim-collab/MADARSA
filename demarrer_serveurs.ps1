# MADARSA - Script de démarrage des serveurs
# PowerShell Script

$ErrorActionPreference = "Stop"

# Couleurs
function Write-Success { Write-Host "✅ $args" -ForegroundColor Green }
function Write-Info { Write-Host "📋 $args" -ForegroundColor Cyan }
function Write-Warning { Write-Host "⚠️  $args" -ForegroundColor Yellow }
function Write-Error { Write-Host "❌ $args" -ForegroundColor Red }
function Write-Step { Write-Host "🔧 $args" -ForegroundColor Magenta }

Write-Host "========================================" -ForegroundColor Green
Write-Host "  MADARSA - Démarrage des serveurs" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Green
Write-Host ""

# Vérifier que nous sommes dans le bon dossier
if (-not (Test-Path "backend")) {
    Write-Error "Ce script doit être exécuté depuis la racine du projet"
    Write-Host "Dossier actuel: $PWD"
    Read-Host "Appuyez sur Entrée pour quitter"
    exit 1
}

Write-Info "Vérifications préalables..."
Write-Host ""

# Vérifier MySQL
Write-Step "Vérification de MySQL..."
$mysqlService = Get-Service | Where-Object { $_.Name -like "*mysql*" -and $_.Status -eq "Running" } | Select-Object -First 1

if ($null -eq $mysqlService) {
    Write-Warning "MySQL n'est pas démarré"
    Write-Host ""
    Write-Host "Services MySQL disponibles:" -ForegroundColor Cyan
    Get-Service | Where-Object { $_.Name -like "*mysql*" } | Format-Table -AutoSize
    Write-Host ""
    
    $availableServices = Get-Service | Where-Object { $_.Name -like "*mysql*" }
    if ($availableServices.Count -gt 0) {
        $serviceName = $availableServices[0].Name
        $response = Read-Host "Voulez-vous démarrer le service '$serviceName' ? (O/N)"
        if ($response -eq "O" -or $response -eq "o") {
            try {
                Start-Service $serviceName
                Write-Success "MySQL démarré (Service: $serviceName)"
            }
            catch {
                Write-Error "Erreur lors du démarrage de MySQL: $_"
                Read-Host "Appuyez sur Entrée pour quitter"
                exit 1
            }
        }
        else {
            Write-Error "MySQL doit être démarré pour continuer"
            Read-Host "Appuyez sur Entrée pour quitter"
            exit 1
        }
    }
    else {
        Write-Error "Aucun service MySQL trouvé"
        Read-Host "Appuyez sur Entrée pour quitter"
        exit 1
    }
}
else {
    Write-Success "MySQL est démarré (Service: $($mysqlService.Name))"
}

Write-Host ""
Write-Info "Vérification et installation des dépendances..."
Write-Host ""

# Backend dependencies
if (-not (Test-Path "backend\node_modules")) {
    Write-Step "Installation des dépendances backend..."
    Push-Location backend
    try {
        npm install
        Write-Success "Dépendances backend installées"
    }
    catch {
        Write-Error "Erreur lors de l'installation des dépendances backend: $_"
        Pop-Location
        Read-Host "Appuyez sur Entrée pour quitter"
        exit 1
    }
    Pop-Location
}
else {
    Write-Success "Dépendances backend déjà installées"
}

# Frontend dependencies
if (-not (Test-Path "frontend\node_modules")) {
    Write-Step "Installation des dépendances frontend..."
    Push-Location frontend
    try {
        npm install
        Write-Success "Dépendances frontend installées"
    }
    catch {
        Write-Error "Erreur lors de l'installation des dépendances frontend: $_"
        Pop-Location
        Read-Host "Appuyez sur Entrée pour quitter"
        exit 1
    }
    Pop-Location
}
else {
    Write-Success "Dépendances frontend déjà installées"
}

Write-Host ""
Write-Step "Vérification de Prisma..."
Write-Host ""

# Prisma Client
if (-not (Test-Path "backend\node_modules\.prisma\client")) {
    Write-Step "Génération du client Prisma..."
    Push-Location backend
    try {
        npx prisma generate
        Write-Success "Client Prisma généré"
    }
    catch {
        Write-Error "Erreur lors de la génération du client Prisma: $_"
        Pop-Location
        Read-Host "Appuyez sur Entrée pour quitter"
        exit 1
    }
    Pop-Location
}
else {
    Write-Success "Client Prisma déjà généré"
}

# Vérifier .env
if (-not (Test-Path "backend\.env")) {
    Write-Warning "Fichier .env manquant dans backend"
    Write-Host ""
    Write-Step "Création d'un fichier .env par défaut..."
    'DATABASE_URL="mysql://root@localhost:3306/madarsa"' | Out-File -FilePath "backend\.env" -Encoding UTF8
    Write-Success "Fichier .env créé"
    Write-Host ""
    Write-Warning "IMPORTANT: Vérifiez que les paramètres de connexion sont corrects"
    Write-Host "Fichier: backend\.env" -ForegroundColor Cyan
    Read-Host "Appuyez sur Entrée pour continuer"
}
else {
    Write-Success "Fichier .env existe"
}

Write-Host ""
Write-Info "Démarrage des serveurs..."
Write-Host ""
Write-Warning "Deux fenêtres vont s'ouvrir :"
Write-Host "   1. Backend (Port 4000)" -ForegroundColor Yellow
Write-Host "   2. Frontend (Port 4001)" -ForegroundColor Yellow
Write-Host ""
Write-Warning "Ne fermez PAS ces fenêtres !"
Write-Host ""
Read-Host "Appuyez sur Entrée pour continuer"

# Démarrer le backend
Write-Step "Démarrage du backend..."
$backendPath = Join-Path $PWD "backend"
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$backendPath'; Write-Host '🚀 Démarrage du serveur backend...' -ForegroundColor Green; npm run dev" -WindowStyle Normal

# Attendre un peu
Write-Host "⏳ Attente du démarrage du backend (5 secondes)..." -ForegroundColor Cyan
Start-Sleep -Seconds 5

# Démarrer le frontend
Write-Step "Démarrage du frontend..."
$frontendPath = Join-Path $PWD "frontend"
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$frontendPath'; Write-Host '🚀 Démarrage du serveur frontend...' -ForegroundColor Green; npm run dev" -WindowStyle Normal

Write-Host ""
Write-Host "========================================" -ForegroundColor Green
Write-Host "✅ Serveurs démarrés !" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Green
Write-Host ""
Write-Host "📍 URLs :" -ForegroundColor Cyan
Write-Host "   Backend:  http://localhost:4000" -ForegroundColor White
Write-Host "   Frontend: http://localhost:4001" -ForegroundColor White
Write-Host ""
Write-Host "🧪 Tests :" -ForegroundColor Cyan
Write-Host "   Backend Health: http://localhost:4000/health" -ForegroundColor White
Write-Host "   API Students:   http://localhost:4000/api/students" -ForegroundColor White
Write-Host ""
Write-Host "[i] Pour arreter les serveurs :" -ForegroundColor Cyan
Write-Host "   - Fermez les fenetres Backend et Frontend" -ForegroundColor White
Write-Host "   - Ou appuyez sur Ctrl+C dans chaque fenetre" -ForegroundColor White
Write-Host ""
Write-Host "[?] Documentation :" -ForegroundColor Cyan
Write-Host "   - DEMARRER_SERVEURS.md" -ForegroundColor White
Write-Host "   - REDEMARRER_SERVEURS.md" -ForegroundColor White
Write-Host "   - RESOUDRE_PROBLEMES.md" -ForegroundColor White
Write-Host ""
Read-Host "Appuyez sur Entrée pour fermer cette fenêtre"
