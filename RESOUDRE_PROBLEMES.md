# Guide simple pour résoudre les problèmes

## 🚀 Solution rapide (automatique)

Double-cliquez sur :
```
D:\Mes Projets\CURSOR\MADARSA\backend\resoudre_probleme_simple.bat
```

Ce script va :
1. ✅ Vérifier et démarrer MySQL si nécessaire
2. ✅ Corriger le fichier .env
3. ✅ Tester la connexion MySQL
4. ✅ Régénérer Prisma (si vous le souhaitez)

## 📋 Résolution manuelle étape par étape

### Étape 1 : Démarrer MySQL

```bash
net start MySQL80
```

### Étape 2 : Corriger le fichier .env

```bash
cd "D:\Mes Projets\CURSOR\MADARSA\backend"
npm run fix-env
```

### Étape 3 : Tester la connexion

```bash
npm run test-connection
```

Si ça fonctionne, vous verrez :
```
✅ Connexion réussie
✅ Test de requête réussi
✅ La base de données "madarsa" existe
```

### Étape 4 : Arrêter le serveur backend

Si le serveur backend tourne, arrêtez-le avec `Ctrl+C` dans son terminal.

### Étape 5 : Régénérer Prisma

```bash
npx prisma generate
```

### Étape 6 : Redémarrer le backend

```bash
npm run dev
```

Vous devriez voir :
```
API listening on :4000
```

### Étape 7 : Vérifier que tout fonctionne

1. Ouvrez http://localhost:4000/health
   - Devrait afficher : `{"status":"ok"}`

2. Ouvrez http://localhost:4000/api/students
   - Devrait afficher la liste des étudiants en JSON

## 🔧 Problèmes courants et solutions

### Problème : "Authentication failed"

**Solution :**
```bash
cd backend
npm run fix-env
npm run test-connection
```

Si ça ne fonctionne toujours pas, modifiez manuellement le fichier `.env` :
```env
DATABASE_URL="mysql://root:VOTRE_MOT_DE_PASSE@localhost:3306/madarsa"
```

### Problème : "Cannot reach database server"

**Solution :**
1. Vérifiez que MySQL est démarré : `net start MySQL80`
2. Vérifiez que le port 3306 n'est pas bloqué par le firewall

### Problème : "Access denied for user 'pma'"

**Solution :**
```bash
cd backend
grant_permissions.bat
```

Ou manuellement dans MySQL :
```sql
GRANT ALL PRIVILEGES ON madarsa.* TO 'pma'@'localhost';
FLUSH PRIVILEGES;
```

### Problème : "EPERM: operation not permitted" lors de prisma generate

**Solution :**
1. Arrêtez le serveur backend (Ctrl+C)
2. Exécutez : `npx prisma generate`
3. Redémarrez le serveur : `npm run dev`

### Problème : "Port 4000 already in use"

**Solution :**
```bash
# Trouver le processus
netstat -ano | findstr :4000

# Arrêter le processus (remplacez <PID> par le numéro trouvé)
taskkill /PID <PID> /F
```

## ✅ Checklist de vérification

Avant de démarrer l'application, vérifiez :

- [ ] MySQL est démarré
- [ ] Le fichier `.env` existe dans `backend/`
- [ ] Le fichier `.env` a le bon format : `DATABASE_URL="mysql://root@localhost:3306/madarsa"`
- [ ] La base de données `madarsa` existe
- [ ] Les tables sont créées (migrations Prisma appliquées)
- [ ] Prisma Client est régénéré : `npx prisma generate`
- [ ] Le serveur backend démarre sans erreur
- [ ] http://localhost:4000/health répond `{"status":"ok"}`

## 🎯 Commandes utiles

```bash
# Démarrer MySQL
net start MySQL80

# Arrêter MySQL
net stop MySQL80

# Tester la connexion
cd backend
npm run test-connection

# Corriger .env
npm run fix-env

# Régénérer Prisma
npx prisma generate

# Démarrer le backend
npm run dev

# Démarrer le frontend
cd ../frontend
npm run dev
```

## 📞 Si rien ne fonctionne

1. Vérifiez les logs du backend dans le terminal
2. Vérifiez la console du navigateur (F12)
3. Vérifiez que tous les services sont démarrés :
   - MySQL
   - Backend (port 4000)
   - Frontend (port 5173)

4. Consultez les guides détaillés :
   - `DEMARRER_SERVEURS.md`
   - `CORRIGER_AUTHENTIFICATION.md`
   - `CORRIGER_PERMISSIONS_PMA.md`






