# 🎓 MADARSA - Système de Gestion Scolaire

Application web complète pour la gestion d'une école, incluant la gestion des étudiants, des classes, des paiements et bien plus encore.

## 📋 Table des matières

- [Aperçu](#-aperçu)
- [Technologies utilisées](#-technologies-utilisées)
- [Prérequis](#-prérequis)
- [Installation rapide](#-installation-rapide)
- [Démarrage des serveurs](#-démarrage-des-serveurs)
- [Structure du projet](#-structure-du-projet)
- [Configuration](#-configuration)
- [Utilisation](#-utilisation)
- [Scripts disponibles](#-scripts-disponibles)
- [Résolution de problèmes](#-résolution-de-problèmes)
- [Documentation complète](#-documentation-complète)

---

## 🌟 Aperçu

MADARSA est une application web moderne qui permet de gérer efficacement une école avec les fonctionnalités suivantes :

- ✅ **Gestion des étudiants** : Ajout, modification, suppression et recherche d'étudiants
- ✅ **Gestion des classes** : Organisation des étudiants par classes
- ✅ **Gestion des paiements** : Suivi des frais scolaires et des paiements
- ✅ **Tableau de bord** : Vue d'ensemble avec statistiques et graphiques
- ✅ **Interface multilingue** : Support de plusieurs langues
- ✅ **Responsive** : Fonctionne sur PC, tablette et mobile
- ✅ **Export de données** : Export en PDF et Excel

---

## 🛠 Technologies utilisées

### Backend
- **Node.js** + **Express** : Serveur API REST
- **TypeScript** : Typage statique pour plus de sécurité
- **Prisma ORM** : Gestion de la base de données
- **MySQL** : Base de données relationnelle
- **Zod** : Validation des données

### Frontend
- **React** + **TypeScript** : Interface utilisateur moderne
- **Ionic Framework** : Composants UI professionnels
- **Vite** : Build tool ultra-rapide
- **i18next** : Internationalisation
- **jsPDF** : Génération de PDF
- **XLSX** : Export Excel

---

## 📦 Prérequis

Avant de commencer, assurez-vous d'avoir installé :

1. **Node.js** (version 18 ou supérieure)
   - Télécharger : https://nodejs.org/
   - Vérifier : `node --version`

2. **MySQL** (version 8.0 ou supérieure)
   - Télécharger : https://dev.mysql.com/downloads/mysql/
   - Le service MySQL doit être démarré

3. **Git** (optionnel, pour le versioning)
   - Télécharger : https://git-scm.com/

---

## 🚀 Installation rapide

### Étape 1 : Cloner ou télécharger le projet

```bash
# Si vous utilisez Git
git clone <url-du-repo>
cd MADARSA

# Sinon, décompressez le dossier et naviguez dedans
cd MADARSA
```

### Étape 2 : Configuration de la base de données

1. **Démarrer MySQL** (si ce n'est pas déjà fait)
   ```bash
   net start MySQL_Test
   ```

2. **Créer la base de données**
   ```sql
   -- Connectez-vous à MySQL
   mysql -u root -p

   -- Créez la base de données
   CREATE DATABASE madarsa CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
   ```

3. **Configurer le fichier .env**
   
   Créez un fichier `.env` dans le dossier `backend` :
   ```env
   DATABASE_URL="mysql://root:VOTRE_MOT_DE_PASSE@localhost:3306/madarsa"
   ```
   
   ⚠️ Remplacez `VOTRE_MOT_DE_PASSE` par votre mot de passe MySQL
   
   Si vous n'avez pas de mot de passe :
   ```env
   DATABASE_URL="mysql://root@localhost:3306/madarsa"
   ```

### Étape 3 : Installation des dépendances

**Option A : Installation automatique (recommandé)**

Double-cliquez simplement sur `start.bat` - il installera automatiquement toutes les dépendances !

**Option B : Installation manuelle**

```bash
# Backend
cd backend
npm install
npx prisma generate
npx prisma db push
cd ..

# Frontend
cd frontend
npm install
cd ..
```

---

## 🎯 Démarrage des serveurs

### Méthode 1 : Script automatique (RECOMMANDÉ) ⭐

**Double-cliquez sur `start.bat`**

C'est tout ! Le script va :
- ✅ Vérifier que MySQL est démarré
- ✅ Installer les dépendances si nécessaire
- ✅ Générer le client Prisma
- ✅ Démarrer le backend (port 4000)
- ✅ Démarrer le frontend (port 4001)

### Méthode 2 : Script avec plus d'options

**Double-cliquez sur `demarrer_serveurs_ameliore.bat`**

Ce script offre plus de contrôle et de feedback détaillé.

### Méthode 3 : Démarrage manuel

**Terminal 1 - Backend :**
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend :**
```bash
cd frontend
npm run dev
```

---

## 🌐 Accès à l'application

Une fois les serveurs démarrés :

### Frontend (Interface utilisateur)
- **URL** : http://localhost:4001
- C'est ici que vous utiliserez l'application

### Backend (API)
- **URL** : http://localhost:4000
- **Health check** : http://localhost:4000/health
- **API Students** : http://localhost:4000/api/students

---

## 📁 Structure du projet

```
MADARSA/
│
├── backend/                    # Serveur API
│   ├── src/
│   │   ├── index.ts           # Point d'entrée du serveur
│   │   ├── routes/            # Routes API
│   │   └── ...
│   ├── prisma/
│   │   └── schema.prisma      # Schéma de base de données
│   ├── package.json
│   └── .env                   # Configuration (à créer)
│
├── frontend/                   # Interface utilisateur
│   ├── src/
│   │   ├── App.tsx            # Composant principal
│   │   ├── pages/             # Pages de l'application
│   │   ├── components/        # Composants réutilisables
│   │   └── ...
│   ├── package.json
│   └── vite.config.ts
│
├── start.bat                   # 🚀 Script de démarrage rapide
├── demarrer_serveurs_ameliore.bat  # Script détaillé
├── demarrer_serveurs.ps1       # Script PowerShell
│
├── DEMARRER_SERVEURS.md       # Guide de démarrage
├── REDEMARRER_SERVEURS.md     # Guide de redémarrage
├── RESOUDRE_PROBLEMES.md      # Guide de dépannage
├── SETUP_DATABASE.md          # Guide de configuration BDD
│
└── README.md                   # Ce fichier
```

---

## ⚙️ Configuration

### Backend (.env)

Le fichier `backend/.env` contient la configuration de connexion à la base de données :

```env
# Configuration MySQL
DATABASE_URL="mysql://root:password@localhost:3306/madarsa"

# Format général :
# DATABASE_URL="mysql://UTILISATEUR:MOT_DE_PASSE@HÔTE:PORT/NOM_BASE"
```

### Ports utilisés

- **Backend** : 4000
- **Frontend** : 4001
- **MySQL** : 3306

Pour changer les ports, modifiez :
- Backend : `backend/src/index.ts`
- Frontend : `frontend/vite.config.ts`

---

## 💻 Utilisation

### 1. Démarrer l'application

Double-cliquez sur `start.bat` ou suivez les instructions dans [Démarrage des serveurs](#-démarrage-des-serveurs)

### 2. Accéder à l'interface

Ouvrez votre navigateur et allez sur : http://localhost:4001

### 3. Fonctionnalités principales

#### Gestion des étudiants
- Ajouter un nouvel étudiant
- Modifier les informations
- Supprimer un étudiant
- Rechercher et filtrer

#### Gestion des classes
- Créer des classes
- Assigner des étudiants
- Voir les statistiques par classe

#### Gestion des paiements
- Enregistrer les paiements
- Suivre les impayés
- Générer des reçus

#### Exports
- Export PDF des listes d'étudiants
- Export Excel pour analyse
- Impression de documents

---

## 📜 Scripts disponibles

### Scripts de démarrage

| Script | Description | Utilisation |
|--------|-------------|-------------|
| `start.bat` | Démarrage rapide et automatique | Double-clic |
| `demarrer_serveurs_ameliore.bat` | Démarrage avec options détaillées | Double-clic |
| `demarrer_serveurs.ps1` | Script PowerShell moderne | `powershell -ExecutionPolicy Bypass -File .\demarrer_serveurs.ps1` |

### Scripts Backend (dans `backend/`)

```bash
npm run dev          # Démarrer en mode développement
npm run build        # Compiler TypeScript
npm start            # Démarrer en production
npm run prisma       # Commandes Prisma
npm run seed         # Peupler la base de données
npm run test-connection  # Tester la connexion MySQL
npm run fix-env      # Réparer le fichier .env
```

### Scripts Frontend (dans `frontend/`)

```bash
npm run dev          # Démarrer en mode développement
npm run build        # Compiler pour production
npm run preview      # Prévisualiser le build
```

### Scripts Prisma (dans `backend/`)

```bash
npx prisma generate  # Générer le client Prisma
npx prisma db push   # Synchroniser le schéma avec la BDD
npx prisma studio    # Interface graphique pour la BDD
npx prisma migrate dev  # Créer une migration
```

---

## 🔧 Résolution de problèmes

### ❌ Erreur : "Cannot find module"

**Solution :**
```bash
# Dans backend
cd backend
npm install

# Dans frontend
cd frontend
npm install
```

### ❌ Erreur : "Port already in use"

**Solution :**
```bash
# Trouver le processus utilisant le port 4000
netstat -ano | findstr :4000

# Tuer le processus (remplacez <PID> par le numéro trouvé)
taskkill /PID <PID> /F
```

### ❌ Erreur : "Cannot reach database server"

**Solutions :**
1. Vérifier que MySQL est démarré :
   ```bash
   net start MySQL_Test
   ```

2. Vérifier le fichier `.env` dans `backend/`

3. Tester la connexion :
   ```bash
   cd backend
   npm run test-connection
   ```

### ❌ Erreur : "Authentication failed"

**Solution :**
```bash
cd backend
npm run fix-env
npm run test-connection
```

### ❌ Prisma Client non généré

**Solution :**
```bash
cd backend
npx prisma generate
```

### 📚 Plus de solutions

Consultez le fichier `RESOUDRE_PROBLEMES.md` pour une liste complète des problèmes et solutions.

---

## 📖 Documentation complète

Le projet contient plusieurs guides détaillés :

| Document | Description |
|----------|-------------|
| `README.md` | Ce fichier - Vue d'ensemble du projet |
| `DEMARRER_SERVEURS.md` | Guide détaillé pour démarrer les serveurs |
| `REDEMARRER_SERVEURS.md` | Comment redémarrer proprement les serveurs |
| `RESOUDRE_PROBLEMES.md` | Solutions aux problèmes courants |
| `SETUP_DATABASE.md` | Configuration de la base de données |
| `DEBUG_AFFICHAGE_DONNEES.md` | Débogage de l'affichage des données |

---

## 🎓 Workflow de développement

### Développement quotidien

1. **Démarrer les serveurs**
   ```bash
   # Double-clic sur start.bat
   # OU
   .\start.bat
   ```

2. **Faire vos modifications**
   - Les serveurs se rechargent automatiquement (hot reload)
   - Backend : Sauvegardez un fichier `.ts` → rechargement auto
   - Frontend : Sauvegardez un fichier `.tsx` → rechargement auto

3. **Tester vos modifications**
   - Frontend : http://localhost:4001
   - Backend API : http://localhost:4000

4. **Arrêter les serveurs**
   - Fermez les fenêtres de terminal
   - OU appuyez sur `Ctrl+C` dans chaque terminal

### Modifications de la base de données

1. **Modifier le schéma**
   ```bash
   # Éditez backend/prisma/schema.prisma
   ```

2. **Appliquer les changements**
   ```bash
   cd backend
   npx prisma db push
   npx prisma generate
   ```

3. **Redémarrer le backend**

---

## 🚀 Déploiement en production

### Préparer le backend

```bash
cd backend
npm run build
npm start
```

### Préparer le frontend

```bash
cd frontend
npm run build
# Les fichiers seront dans frontend/dist
```

### Variables d'environnement

Créez un fichier `.env` en production avec :
```env
DATABASE_URL="mysql://user:password@production-host:3306/madarsa"
NODE_ENV=production
```

---

## 🤝 Contribution

Pour contribuer au projet :

1. Créez une branche pour votre fonctionnalité
2. Faites vos modifications
3. Testez soigneusement
4. Créez une pull request

---

## 📞 Support

En cas de problème :

1. ✅ Consultez `RESOUDRE_PROBLEMES.md`
2. ✅ Vérifiez que MySQL est démarré
3. ✅ Vérifiez le fichier `.env`
4. ✅ Réinstallez les dépendances : `npm install`
5. ✅ Régénérez Prisma : `npx prisma generate`

---

## 📝 Notes importantes

### ⚠️ Deux serveurs requis

L'application nécessite **DEUX serveurs** en cours d'exécution :
- **Backend** (port 4000) : API et logique métier
- **Frontend** (port 4001) : Interface utilisateur

Les deux doivent être démarrés pour que l'application fonctionne !

### ⚠️ MySQL doit être démarré

Avant de lancer l'application, assurez-vous que MySQL est en cours d'exécution :
```bash
net start MySQL_Test
```

### ⚠️ Fichier .env requis

Le fichier `backend/.env` est **obligatoire** et doit contenir la bonne URL de connexion MySQL.

---

## 🎉 Démarrage rapide - Résumé

Pour les pressés, voici le minimum à faire :

1. **Installer MySQL** et le démarrer
2. **Créer la base de données** `madarsa`
3. **Créer le fichier** `backend/.env` avec votre connexion MySQL
4. **Double-cliquer** sur `start.bat`
5. **Ouvrir** http://localhost:4001

C'est tout ! 🚀

---

## 📄 Licence

Ce projet est sous licence privée. Tous droits réservés.

---

## 🌟 Remerciements

Merci d'utiliser MADARSA ! Pour toute question ou suggestion, n'hésitez pas à nous contacter.

---

**Version** : 1.0.0  
**Dernière mise à jour** : Décembre 2024
