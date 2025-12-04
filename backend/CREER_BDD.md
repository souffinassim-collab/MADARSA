# Créer la Base de Données MADARSA

## Problème actuel
Les identifiants MySQL dans `.env` ne sont pas valides.

## Solution 1 : Vérifier/corriger les identifiants MySQL

### Étape 1 : Vérifier tes identifiants MySQL
Ouvre le fichier `.env` dans `D:\Mes Projets\CURSOR\MADARSA\backend\.env`

La ligne actuelle est :
```env
DATABASE_URL="mysql://sfn:Caatsud2014@localhost:3306/madarsa"
```

Vérifie que :
- `sfn` est bien ton nom d'utilisateur MySQL
- `Caatsud2014` est bien ton mot de passe MySQL
- MySQL est démarré sur le port 3306

### Étape 2 : Tester la connexion
Ouvre MySQL (phpMyAdmin, MySQL Workbench, ou ligne de commande) et teste la connexion avec ces identifiants.

### Étape 3 : Si les identifiants sont incorrects
Modifie le fichier `.env` avec les bons identifiants :
```env
DATABASE_URL="mysql://TON_USER:TON_MOT_DE_PASSE@localhost:3306/madarsa"
```

Puis réessaye :
```bash
cd "D:\Mes Projets\CURSOR\MADARSA\backend"
npx prisma migrate dev --name init
```

## Solution 2 : Créer la base manuellement avec SQL

Si tu préfères créer la base de données manuellement :

### Étape 1 : Ouvre MySQL
- Via phpMyAdmin : http://localhost/phpmyadmin
- Via MySQL Workbench
- Via ligne de commande : `mysql -u sfn -p`

### Étape 2 : Exécute le script SQL
Ouvre le fichier `create_database.sql` dans ce dossier et exécute-le dans MySQL.

Ou copie-colle ce contenu dans MySQL :

```sql
CREATE DATABASE IF NOT EXISTS madarsa CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE madarsa;

CREATE TABLE IF NOT EXISTS `Student` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `firstName` VARCHAR(191) NOT NULL,
  `lastName` VARCHAR(191) NOT NULL,
  `phone` VARCHAR(191) UNIQUE,
  `guardianName` VARCHAR(191),
  `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updatedAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3) ON UPDATE CURRENT_TIMESTAMP(3)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `Teacher` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `firstName` VARCHAR(191) NOT NULL,
  `lastName` VARCHAR(191) NOT NULL,
  `phone` VARCHAR(191) UNIQUE,
  `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updatedAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3) ON UPDATE CURRENT_TIMESTAMP(3)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `Attendance` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `date` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `status` ENUM('PRESENT', 'ABSENT', 'LATE') NOT NULL,
  `delayMin` INT NOT NULL DEFAULT 0,
  `studentId` INT NOT NULL,
  `teacherId` INT,
  FOREIGN KEY (`studentId`) REFERENCES `Student`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE,
  FOREIGN KEY (`teacherId`) REFERENCES `Teacher`(`id`) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `Payment` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `studentId` INT NOT NULL,
  `amountDZD` DECIMAL(10,2) NOT NULL,
  `month` INT NOT NULL,
  `year` INT NOT NULL,
  `paidAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `method` ENUM('CASH', 'CARD', 'TRANSFER') NOT NULL,
  `note` VARCHAR(191),
  FOREIGN KEY (`studentId`) REFERENCES `Student`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `QuranProgress` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `studentId` INT NOT NULL,
  `surah` VARCHAR(191) NOT NULL,
  `fromAyah` INT NOT NULL,
  `toAyah` INT NOT NULL,
  `notes` VARCHAR(191),
  `recordedAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  FOREIGN KEY (`studentId`) REFERENCES `Student`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
```

### Étape 3 : Synchroniser Prisma
Une fois les tables créées, synchronise Prisma :
```bash
cd "D:\Mes Projets\CURSOR\MADARSA\backend"
npx prisma db pull
npx prisma generate
```

## Vérifier que ça fonctionne

Une fois la base créée, teste :
```bash
cd "D:\Mes Projets\CURSOR\MADARSA\backend"
npm run dev
```

L'API devrait démarrer sans erreur de connexion à la base de données.

