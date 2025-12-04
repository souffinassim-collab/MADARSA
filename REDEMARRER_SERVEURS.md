# Redémarrer les Serveurs Correctement

## Problème actuel
- Cache Vite obsolète (erreurs 504)
- Prisma Client obsolète (erreurs d'authentification MySQL)

## Solution : Redémarrer proprement

### Étape 1 : Arrêter les serveurs en cours
1. Dans les terminaux où tournent les serveurs, appuie sur `Ctrl+C` pour les arrêter
2. Ou ferme les terminaux

### Étape 2 : Vérifier la configuration MySQL
Le fichier `.env` doit contenir :
```env
DATABASE_URL="mysql://root:@localhost:3306/madarsa"
```

### Étape 3 : Régénérer Prisma Client
```bash
cd "D:\Mes Projets\CURSOR\MADARSA\backend"
npx prisma generate
```

### Étape 4 : Redémarrer le Backend
```bash
cd "D:\Mes Projets\CURSOR\MADARSA\backend"
npm run dev
```

Tu devrais voir :
```
API listening on :4000
```

### Étape 5 : Redémarrer le Frontend (dans un NOUVEAU terminal)
```bash
cd "D:\Mes Projets\CURSOR\MADARSA\frontend"
npm run dev
```

### Étape 6 : Tester
1. Ouvre http://localhost:4001 dans ton navigateur
2. Rafraîchis la page (F5)
3. L'application devrait fonctionner sans erreurs

## Si ça ne fonctionne toujours pas

Vérifie que MySQL est bien démarré :
- Windows Services → MySQL → Démarrer
- Ou via XAMPP/WAMP

Teste la connexion :
```bash
cd "D:\Mes Projets\CURSOR\MADARSA\backend"
node test_mysql_connection.js
```

