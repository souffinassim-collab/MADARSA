# Guide pour démarrer les serveurs

## ⚠️ Important : Deux serveurs doivent être démarrés

1. **Backend** (API) : Port 4000
2. **Frontend** (Interface) : Port 4001

## 🚀 Démarrer le Backend

### Étape 1 : Ouvrir un terminal pour le backend

1. Ouvrez un terminal (PowerShell ou CMD)
2. Naviguez vers le dossier backend :

```bash
cd "D:\Mes Projets\CURSOR\MADARSA\backend"
```

### Étape 2 : Vérifier que MySQL est démarré

```bash
net start MySQL80
```

Ou vérifiez dans les Services Windows que MySQL est en cours d'exécution.

### Étape 3 : Vérifier le fichier .env

Assurez-vous que le fichier `.env` existe dans le dossier `backend` avec :

```env
DATABASE_URL="mysql://root@localhost:3306/madarsa"
```

Ou avec mot de passe :
```env
DATABASE_URL="mysql://root:VOTRE_MOT_DE_PASSE@localhost:3306/madarsa"
```

### Étape 4 : Régénérer Prisma (si nécessaire)

```bash
npx prisma generate
```

### Étape 5 : Démarrer le serveur backend

```bash
npm run dev
```

Vous devriez voir :
```
API listening on :4000
```

**⚠️ IMPORTANT :** Laissez ce terminal ouvert ! Le serveur doit rester en cours d'exécution.

## 🎨 Démarrer le Frontend

### Étape 1 : Ouvrir un NOUVEAU terminal pour le frontend

1. Ouvrez un **nouveau terminal** (ne fermez pas celui du backend)
2. Naviguez vers le dossier frontend :

```bash
cd "D:\Mes Projets\CURSOR\MADARSA\frontend"
```

### Étape 2 : Démarrer le serveur frontend

```bash
npm run dev
```

Vous devriez voir :
```
  VITE v5.x.x  ready in xxx ms

  ➜  Local:   http://localhost:4001/
  ➜  Network: use --host to expose
```

**⚠️ IMPORTANT :** Laissez ce terminal ouvert aussi !

## ✅ Vérifier que tout fonctionne

### Test 1 : Vérifier le backend

Ouvrez votre navigateur et allez sur :
- http://localhost:4000/health

Vous devriez voir : `{"status":"ok"}`

### Test 2 : Vérifier l'API des étudiants

- http://localhost:4000/api/students

Vous devriez voir la liste des étudiants en JSON.

### Test 3 : Vérifier le frontend

- http://localhost:4001

Vous devriez voir l'interface de l'application.

## 🔧 Résolution de problèmes

### Erreur : "Cannot find module"

```bash
# Dans le dossier backend
npm install

# Dans le dossier frontend
npm install
```

### Erreur : "Port already in use"

Un autre processus utilise le port. Trouvez-le et arrêtez-le :

```bash
# Pour le port 4000 (backend)
netstat -ano | findstr :4000
taskkill /PID <PID> /F

# Pour le port 4001 (frontend)
netstat -ano | findstr :4001
taskkill /PID <PID> /F
```

### Erreur : "Authentication failed"

Vérifiez votre fichier `.env` et exécutez :

```bash
cd backend
npm run fix-env
npm run test-connection
npx prisma generate
```

### Erreur : "Cannot reach database server"

1. Vérifiez que MySQL est démarré : `net start MySQL80`
2. Vérifiez que la base de données existe
3. Vérifiez le fichier `.env`

## 📋 Résumé des commandes

### Terminal 1 (Backend)
```bash
cd "D:\Mes Projets\CURSOR\MADARSA\backend"
npm run dev
```

### Terminal 2 (Frontend)
```bash
cd "D:\Mes Projets\CURSOR\MADARSA\frontend"
npm run dev
```

## 🎯 Ordre de démarrage recommandé

1. ✅ Démarrer MySQL
2. ✅ Démarrer le Backend (Terminal 1)
3. ✅ Vérifier que le backend répond (http://localhost:4000/health)
4. ✅ Démarrer le Frontend (Terminal 2)
5. ✅ Ouvrir l'application (http://localhost:4001)

