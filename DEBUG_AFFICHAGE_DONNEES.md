# Guide de débogage - Les données ne s'affichent pas

## Vérifications à faire

### 1. Vérifier que le backend est démarré

Ouvrez un terminal et vérifiez que le serveur backend tourne :

```bash
cd "D:\Mes Projets\CURSOR\MADARSA\backend"
npm run dev
```

Vous devriez voir :
```
API listening on :4000
```

### 2. Vérifier que MySQL est démarré

```bash
net start MySQL80
# ou
net start MySQL
```

### 3. Tester l'API directement

Ouvrez votre navigateur et allez sur :
- http://localhost:4000/health (devrait retourner `{"status":"ok"}`)
- http://localhost:4000/api/students (devrait retourner la liste des étudiants en JSON)

### 4. Vérifier la console du navigateur

1. Ouvrez les outils de développement (F12)
2. Allez dans l'onglet "Console"
3. Rechargez la page
4. Vérifiez s'il y a des erreurs :
   - Erreurs CORS
   - Erreurs de connexion (net::ERR_CONNECTION_REFUSED)
   - Erreurs 404 ou 500

### 5. Vérifier les données dans la base

Connectez-vous à MySQL et vérifiez que les données existent :

```sql
USE madarsa;
SELECT COUNT(*) FROM student;
SELECT * FROM student LIMIT 5;
```

### 6. Vérifier le fichier .env

Dans `backend/.env`, vérifiez que `DATABASE_URL` est correct :

```env
DATABASE_URL="mysql://root@localhost:3306/madarsa"
```

Ou avec mot de passe :
```env
DATABASE_URL="mysql://root:VOTRE_MOT_DE_PASSE@localhost:3306/madarsa"
```

### 7. Régénérer le client Prisma

Si les données sont dans MySQL mais ne s'affichent pas :

```bash
cd backend
npx prisma generate
```

Puis redémarrez le serveur backend.

## Solutions courantes

### Problème : "Impossible de se connecter au serveur"
**Solution :** Démarrez le backend avec `npm run dev` dans le dossier `backend`

### Problème : Erreur CORS
**Solution :** Vérifiez que `cors()` est bien configuré dans `backend/src/index.ts`

### Problème : Les données existent dans MySQL mais ne s'affichent pas
**Solution :** 
1. Régénérez le client Prisma : `npx prisma generate`
2. Redémarrez le backend
3. Videz le cache du navigateur (Ctrl+Shift+R)

### Problème : Erreur 500 du serveur
**Solution :** 
1. Vérifiez les logs du backend dans le terminal
2. Vérifiez que la connexion MySQL fonctionne
3. Vérifiez que les tables existent (migrations Prisma)

## Commandes utiles

```bash
# Démarrer le backend
cd backend
npm run dev

# Démarrer le frontend
cd frontend
npm run dev

# Vérifier la connexion MySQL
mysql -u root -p
USE madarsa;
SHOW TABLES;
SELECT * FROM student;
```

