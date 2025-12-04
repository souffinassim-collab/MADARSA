# Guide pour corriger l'erreur d'authentification MySQL

## Erreur
```
Authentication failed against database server, the provided database credentials for `root` are not valid.
```

## Solution rapide

### Étape 1 : Tester la connexion

Exécutez le script de test pour identifier la bonne configuration :

```bash
cd "D:\Mes Projets\CURSOR\MADARSA\backend"
npm run test-connection
```

Ce script va :
- Tester différentes combinaisons d'identifiants
- Trouver la configuration qui fonctionne
- Vous donner la bonne URL à mettre dans `.env`

### Étape 2 : Créer/Mettre à jour le fichier .env

Créez un fichier `.env` dans le dossier `backend` avec le contenu suivant :

**Si vous n'avez PAS de mot de passe pour root :**
```env
DATABASE_URL="mysql://root@localhost:3306/madarsa"
```

**Si vous AVEZ un mot de passe pour root :**
```env
DATABASE_URL="mysql://root:VOTRE_MOT_DE_PASSE@localhost:3306/madarsa"
```

**Si vous utilisez un autre utilisateur :**
```env
DATABASE_URL="mysql://NOM_UTILISATEUR:MOT_DE_PASSE@localhost:3306/madarsa"
```

### Étape 3 : Régénérer le client Prisma

Après avoir corrigé le `.env`, régénérez le client Prisma :

```bash
cd backend
npx prisma generate
```

### Étape 4 : Redémarrer le serveur backend

Arrêtez le serveur (Ctrl+C) et redémarrez-le :

```bash
npm run dev
```

## Solutions alternatives

### Solution 1 : Réinitialiser le mot de passe MySQL

Si vous avez oublié le mot de passe root :

1. Arrêtez MySQL
2. Démarrez MySQL en mode safe :
   ```bash
   mysqld --skip-grant-tables
   ```
3. Dans un autre terminal :
   ```bash
   mysql -u root
   ```
4. Exécutez :
   ```sql
   ALTER USER 'root'@'localhost' IDENTIFIED BY '';
   FLUSH PRIVILEGES;
   ```
5. Redémarrez MySQL normalement

### Solution 2 : Créer un nouvel utilisateur MySQL

Si root ne fonctionne pas, créez un nouvel utilisateur :

```sql
CREATE USER 'madarsa_user'@'localhost' IDENTIFIED BY 'votre_mot_de_passe';
GRANT ALL PRIVILEGES ON madarsa.* TO 'madarsa_user'@'localhost';
FLUSH PRIVILEGES;
```

Puis dans `.env` :
```env
DATABASE_URL="mysql://madarsa_user:votre_mot_de_passe@localhost:3306/madarsa"
```

### Solution 3 : Vérifier avec MySQL Workbench

1. Ouvrez MySQL Workbench
2. Essayez de vous connecter avec différents identifiants
3. Une fois la connexion réussie, utilisez les mêmes identifiants dans `.env`

## Vérification

Pour vérifier que tout fonctionne :

1. Testez la connexion :
   ```bash
   npm run test-connection
   ```

2. Testez l'API :
   - Démarrez le backend : `npm run dev`
   - Ouvrez http://localhost:4000/api/students
   - Vous devriez voir les données en JSON

## Format de DATABASE_URL

Le format est : `mysql://[user]:[password]@[host]:[port]/[database]`

Exemples :
- `mysql://root@localhost:3306/madarsa` (sans mot de passe)
- `mysql://root:monpass@localhost:3306/madarsa` (avec mot de passe)
- `mysql://user:pass@127.0.0.1:3306/madarsa` (autre utilisateur)

## Notes importantes

- Le fichier `.env` doit être dans le dossier `backend`
- Ne commitez JAMAIS le fichier `.env` dans Git (il devrait être dans `.gitignore`)
- Après modification de `.env`, redémarrez toujours le serveur backend
- Régénérez toujours Prisma après modification de `.env` : `npx prisma generate`

