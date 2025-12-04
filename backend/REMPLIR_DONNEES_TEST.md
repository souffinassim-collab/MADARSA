# Guide pour remplir la base de données avec des données de test

## Prérequis

1. **MySQL doit être démarré** sur votre machine
2. La base de données `madarsa` doit être créée
3. Les migrations Prisma doivent être appliquées

## Méthode 1 : Script SQL direct (RECOMMANDÉ)

### Étape 1 : Démarrer MySQL

**Windows (Service) :**
- Ouvrez les Services Windows (services.msc)
- Recherchez "MySQL" ou "MySQL80"
- Assurez-vous qu'il est "En cours d'exécution"

**Ou via la ligne de commande :**
```bash
net start MySQL80
# ou
net start MySQL
```

### Étape 2 : Exécuter le script SQL

**Option A : Via le script batch (Windows)**
```bash
cd "D:\Mes Projets\CURSOR\MADARSA\backend"
insert_data.bat
```

**Option B : Via MySQL Workbench**
1. Ouvrez MySQL Workbench
2. Connectez-vous à votre serveur MySQL
3. Ouvrez le fichier `insert_test_data.sql`
4. Exécutez le script (F9 ou bouton Exécuter)

**Option C : Via la ligne de commande MySQL**
```bash
cd "D:\Mes Projets\CURSOR\MADARSA\backend"
mysql -u root -p < insert_test_data.sql
# (Entrez votre mot de passe si demandé)
```

## Méthode 2 : Script Node.js (Prisma)

### Étape 1 : Vérifier la connexion

Vérifiez que votre fichier `.env` dans le dossier `backend` contient la bonne URL de connexion :

```env
DATABASE_URL="mysql://root:VOTRE_MOT_DE_PASSE@localhost:3306/madarsa"
```

Si vous n'avez pas de mot de passe pour root :
```env
DATABASE_URL="mysql://root@localhost:3306/madarsa"
```

### Étape 2 : Appliquer les migrations (si nécessaire)

```bash
cd backend
npx prisma migrate dev
```

### Étape 3 : Exécuter le script de seed

```bash
cd backend
npm run seed
```

## Résultat attendu

Les scripts vont créer :
- ✅ 5 étudiants (Ahmed Benali, Fatima Bouaziz, Omar Khelifi, Aicha Mansouri, Youssef Touati)
- ✅ 3 professeurs (Cheikh Amrani, Cheikha Bouhafs, Cheikh Dridi)
- ✅ 20 présences (sur les 20 derniers jours)
- ✅ 15 paiements (3 par étudiant pour les 3 derniers mois)
- ✅ 15 progrès Coran (3 par étudiant)

## Note

Les scripts suppriment d'abord toutes les données existantes avant d'ajouter les nouvelles. Si vous voulez garder vos données existantes, modifiez les scripts pour commenter les lignes de suppression.

