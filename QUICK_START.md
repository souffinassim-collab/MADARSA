# 🚀 DÉMARRAGE RAPIDE - MADARSA

## En 3 étapes simples :

### 1️⃣ Vérifier MySQL
```bash
net start MySQL_Test
```

### 2️⃣ Créer le fichier .env
Créez le fichier `backend\.env` avec :
```
DATABASE_URL="mysql://root@localhost:3306/madarsa"
```
(Ajoutez votre mot de passe si nécessaire)

### 3️⃣ Lancer l'application
**Double-cliquez sur `start.bat`**

---

## ✅ C'est tout !

L'application s'ouvrira automatiquement sur :
- **Frontend** : http://localhost:4001
- **Backend** : http://localhost:4000

---

## 🔧 En cas de problème

### MySQL ne démarre pas ?
```bash
# Vérifier les services MySQL disponibles
Get-Service | Where-Object {$_.Name -like "*mysql*"}

# Démarrer le bon service
net start [NOM_DU_SERVICE]
```

### Port déjà utilisé ?
```bash
# Trouver le processus
netstat -ano | findstr :4000

# Tuer le processus
taskkill /PID [PID] /F
```

### Erreur de dépendances ?
```bash
# Backend
cd backend
npm install
npx prisma generate

# Frontend
cd frontend
npm install
```

---

## 📚 Documentation complète

Pour plus de détails, consultez :
- `README.md` - Documentation complète
- `DEMARRER_SERVEURS.md` - Guide détaillé de démarrage
- `RESOUDRE_PROBLEMES.md` - Solutions aux problèmes

---

**Besoin d'aide ?** Consultez la documentation complète dans `README.md`
