# Configuration de la Base de Données MySQL

## Problème actuel
L'application ne peut pas se connecter à MySQL sur `localhost:3306`.

## Solutions

### Option 1 : Démarrer MySQL (si installé)
1. Vérifie que MySQL est installé sur ton système
2. Démarre le service MySQL :
   - Windows : Services → MySQL → Démarrer
   - Ou via ligne de commande : `net start MySQL`

### Option 2 : Installer MySQL (si non installé)
1. Télécharge MySQL depuis : https://dev.mysql.com/downloads/mysql/
2. Installe MySQL avec le port par défaut (3306)
3. Note ton nom d'utilisateur et mot de passe root

### Option 3 : Utiliser XAMPP/WAMP (plus simple)
1. Télécharge XAMPP : https://www.apachefriends.org/
2. Installe et démarre MySQL via le panneau de contrôle XAMPP
3. MySQL sera accessible sur `localhost:3306`

## Configuration du fichier .env

Une fois MySQL démarré, édite le fichier :
`D:\Mes Projets\CURSOR\MADARSA\backend\.env`

Et mets à jour la ligne DATABASE_URL avec tes informations :

```env
DATABASE_URL="mysql://USERNAME:PASSWORD@localhost:3306/madarsa"
```

Remplace :
- `USERNAME` par ton utilisateur MySQL (généralement `root`)
- `PASSWORD` par ton mot de passe MySQL
- `madarsa` par le nom de la base de données (elle sera créée automatiquement)

Exemple :
```env
DATABASE_URL="mysql://root:monmotdepasse@localhost:3306/madarsa"
```

## Créer la base de données et les tables

Une fois MySQL démarré et le .env configuré :

```bash
cd "D:\Mes Projets\CURSOR\MADARSA\backend"
npx prisma migrate dev --name init
```

Cela va :
1. Créer la base de données `madarsa` si elle n'existe pas
2. Créer toutes les tables nécessaires

## Vérifier la connexion

Teste la connexion :
```bash
cd "D:\Mes Projets\CURSOR\MADARSA\backend"
npx prisma db pull
```

Si ça fonctionne, tu verras le schéma de la base de données.

## Redémarrer les serveurs

Une fois MySQL configuré :

1. **Backend** :
```bash
cd "D:\Mes Projets\CURSOR\MADARSA\backend"
npm run dev
```

2. **Frontend** (dans un autre terminal) :
```bash
cd "D:\Mes Projets\CURSOR\MADARSA\frontend"
npm run dev
```

## Note importante

Les erreurs "Outdated Optimize Dep" dans Vite seront résolues après avoir :
1. Nettoyé le cache (déjà fait)
2. Redémarré le serveur Vite

