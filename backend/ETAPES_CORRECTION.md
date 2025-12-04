# Étapes pour corriger l'erreur d'authentification

## ✅ Étape 1 : Fichier .env corrigé

Le fichier `.env` a été corrigé automatiquement. Le format est maintenant :
```
DATABASE_URL="mysql://root@localhost:3306/madarsa"
```

## ⚠️ Étape 2 : Arrêter le serveur backend

**IMPORTANT** : Avant de régénérer Prisma, vous devez arrêter le serveur backend s'il est en cours d'exécution.

1. Trouvez le terminal où le serveur backend tourne
2. Appuyez sur `Ctrl+C` pour l'arrêter

## ✅ Étape 3 : Régénérer Prisma

Une fois le serveur arrêté, exécutez :

```bash
cd "D:\Mes Projets\CURSOR\MADARSA\backend"
npx prisma generate
```

## ✅ Étape 4 : Tester la connexion

Vérifiez que la connexion fonctionne :

```bash
npm run test-connection
```

Vous devriez voir :
```
✅ Connexion réussie
✅ Test de requête réussi
✅ La base de données "madarsa" existe
```

## ✅ Étape 5 : Redémarrer le serveur backend

```bash
npm run dev
```

Vous devriez voir :
```
API listening on :4000
```

## ✅ Étape 6 : Vérifier que les données s'affichent

1. Ouvrez le frontend : http://localhost:5173
2. Allez sur la page des étudiants
3. Les données devraient maintenant s'afficher

## Si vous avez toujours des problèmes

### Si vous avez un mot de passe pour root

Modifiez le fichier `.env` :
```env
DATABASE_URL="mysql://root:VOTRE_MOT_DE_PASSE@localhost:3306/madarsa"
```

Puis répétez les étapes 2 à 6.

### Si MySQL n'est pas démarré

```bash
net start MySQL80
```

### Si la base de données n'existe pas

```bash
mysql -u root -p
CREATE DATABASE madarsa;
exit
```

Puis appliquez les migrations :
```bash
npx prisma migrate dev
```

