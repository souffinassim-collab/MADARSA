# 📜 SCRIPTS DISPONIBLES - MADARSA

Ce document liste tous les scripts disponibles dans le projet MADARSA.

---

## 🚀 Scripts de démarrage (Racine du projet)

### start.bat ⭐ RECOMMANDÉ
**Démarrage automatique rapide**
```bash
.\start.bat
# OU double-clic sur le fichier
```
- ✅ Vérifie MySQL automatiquement
- ✅ Installe les dépendances si nécessaire
- ✅ Génère Prisma automatiquement
- ✅ Démarre backend et frontend
- ✅ Aucune interaction requise

### demarrer_serveurs_ameliore.bat
**Démarrage avec options détaillées**
```bash
.\demarrer_serveurs_ameliore.bat
```
- ✅ Détection automatique du service MySQL
- ✅ Messages détaillés
- ✅ Gestion des erreurs améliorée
- ✅ Création automatique du .env si manquant

### demarrer_serveurs.bat
**Script original**
```bash
.\demarrer_serveurs.bat
```
- ✅ Script de base
- ⚠️ Nécessite interaction utilisateur

### demarrer_serveurs.ps1
**Script PowerShell moderne**
```bash
powershell -ExecutionPolicy Bypass -File .\demarrer_serveurs.ps1
```
- ✅ Interface colorée
- ✅ Gestion avancée des erreurs
- ✅ Détection automatique de MySQL

---

## 🔧 Scripts Backend (dans `backend/`)

### Scripts de développement

#### npm run dev
**Démarrer le serveur en mode développement**
```bash
cd backend
npm run dev
```
- Hot reload activé
- Port 4000
- Mode développement

#### npm run build
**Compiler TypeScript en JavaScript**
```bash
cd backend
npm run build
```
- Génère le dossier `dist/`
- Prêt pour la production

#### npm start
**Démarrer le serveur en mode production**
```bash
cd backend
npm start
```
- Utilise les fichiers compilés dans `dist/`
- Mode production

### Scripts de base de données

#### npm run prisma
**Accéder aux commandes Prisma**
```bash
cd backend
npm run prisma -- [commande]

# Exemples :
npm run prisma -- generate
npm run prisma -- db push
npm run prisma -- studio
```

#### npx prisma generate
**Générer le client Prisma**
```bash
cd backend
npx prisma generate
```
- Génère le client TypeScript
- À exécuter après modification du schema

#### npx prisma db push
**Synchroniser le schéma avec la base de données**
```bash
cd backend
npx prisma db push
```
- Applique les changements du schema.prisma
- Crée/modifie les tables

#### npx prisma studio
**Interface graphique pour la base de données**
```bash
cd backend
npx prisma studio
```
- Ouvre http://localhost:5555
- Visualiser et éditer les données

#### npx prisma migrate dev
**Créer une migration**
```bash
cd backend
npx prisma migrate dev --name [nom_migration]
```
- Crée un fichier de migration
- Applique la migration

### Scripts utilitaires

#### npm run seed
**Peupler la base de données**
```bash
cd backend
npm run seed
```
- Ajoute des données de test
- Utilise `seed.js`

#### npm run test-connection
**Tester la connexion MySQL**
```bash
cd backend
npm run test-connection
```
- Vérifie la connexion à MySQL
- Affiche les informations de connexion

#### npm run fix-env
**Réparer le fichier .env**
```bash
cd backend
npm run fix-env
```
- Corrige les problèmes d'encodage
- Recrée le fichier .env

---

## 🎨 Scripts Frontend (dans `frontend/`)

### Scripts de développement

#### npm run dev
**Démarrer le serveur de développement**
```bash
cd frontend
npm run dev
```
- Hot reload activé
- Port 4001
- Mode développement

#### npm run build
**Compiler pour la production**
```bash
cd frontend
npm run build
```
- Compile TypeScript
- Optimise les assets
- Génère le dossier `dist/`

#### npm run preview
**Prévisualiser le build de production**
```bash
cd frontend
npm run preview
```
- Sert le contenu de `dist/`
- Test du build de production

---

## 🗄️ Scripts MySQL (Ligne de commande)

### Démarrer MySQL
```bash
# Windows
net start MySQL_Test

# Ou avec le nom de votre service
net start MySQL80
net start MySQL
```

### Arrêter MySQL
```bash
net stop MySQL_Test
```

### Vérifier le statut
```bash
# PowerShell
Get-Service | Where-Object {$_.Name -like "*mysql*"}

# CMD
sc query MySQL_Test
```

### Se connecter à MySQL
```bash
mysql -u root -p
```

### Créer la base de données
```sql
CREATE DATABASE madarsa CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

### Voir les bases de données
```sql
SHOW DATABASES;
```

### Utiliser la base de données
```sql
USE madarsa;
```

### Voir les tables
```sql
SHOW TABLES;
```

---

## 🔍 Scripts de diagnostic

### Vérifier les ports utilisés
```bash
# Port 4000 (Backend)
netstat -ano | findstr :4000

# Port 4001 (Frontend)
netstat -ano | findstr :4001

# Port 3306 (MySQL)
netstat -ano | findstr :3306
```

### Tuer un processus sur un port
```bash
# Trouver le PID
netstat -ano | findstr :4000

# Tuer le processus (remplacer <PID>)
taskkill /PID <PID> /F
```

### Vérifier Node.js et npm
```bash
node --version
npm --version
```

### Nettoyer les dépendances
```bash
# Backend
cd backend
rm -rf node_modules
rm package-lock.json
npm install

# Frontend
cd frontend
rm -rf node_modules
rm package-lock.json
npm install
```

---

## 📦 Scripts d'installation

### Installation complète
```bash
# Backend
cd backend
npm install
npx prisma generate
npx prisma db push

# Frontend
cd frontend
npm install
```

### Réinstallation propre
```bash
# Backend
cd backend
rm -rf node_modules package-lock.json
npm install
npx prisma generate

# Frontend
cd frontend
rm -rf node_modules package-lock.json
npm install
```

---

## 🎯 Workflows recommandés

### Premier démarrage
```bash
1. net start MySQL_Test
2. Créer backend/.env
3. .\start.bat
```

### Développement quotidien
```bash
1. .\start.bat
2. Développer
3. Ctrl+C dans les terminaux pour arrêter
```

### Après modification du schema Prisma
```bash
cd backend
npx prisma db push
npx prisma generate
# Redémarrer le backend
```

### Après git pull
```bash
# Backend
cd backend
npm install
npx prisma generate
npx prisma db push

# Frontend
cd frontend
npm install

# Redémarrer
.\start.bat
```

### Résolution de problèmes
```bash
1. Arrêter tous les serveurs
2. cd backend && npm install && npx prisma generate
3. cd ../frontend && npm install
4. .\start.bat
```

---

## 📝 Raccourcis utiles

### Démarrage ultra-rapide
```bash
.\start.bat
```

### Arrêt des serveurs
- Fermer les fenêtres de terminal
- OU `Ctrl+C` dans chaque terminal

### Redémarrage complet
```bash
# Arrêter les serveurs (Ctrl+C)
# Puis relancer
.\start.bat
```

### Ouvrir Prisma Studio
```bash
cd backend
npx prisma studio
```

### Voir les logs en temps réel
Les logs s'affichent automatiquement dans les fenêtres de terminal ouvertes par `start.bat`

---

## 🆘 Scripts de dépannage

### Problème de connexion MySQL
```bash
cd backend
npm run test-connection
npm run fix-env
```

### Problème Prisma
```bash
cd backend
npx prisma generate
npx prisma db push
```

### Problème de dépendances
```bash
# Backend
cd backend
rm -rf node_modules
npm install

# Frontend
cd frontend
rm -rf node_modules
npm install
```

### Reset complet
```bash
# 1. Arrêter tous les serveurs
# 2. Nettoyer
cd backend
rm -rf node_modules package-lock.json dist
npm install
npx prisma generate

cd ../frontend
rm -rf node_modules package-lock.json dist
npm install

# 3. Redémarrer
cd ..
.\start.bat
```

---

## 📚 Documentation associée

- `README.md` - Documentation complète
- `QUICK_START.md` - Démarrage rapide
- `DEMARRER_SERVEURS.md` - Guide de démarrage détaillé
- `RESOUDRE_PROBLEMES.md` - Solutions aux problèmes
- `SETUP_DATABASE.md` - Configuration de la base de données

---

**Astuce** : Ajoutez ce fichier à vos favoris pour un accès rapide à tous les scripts ! 🌟
