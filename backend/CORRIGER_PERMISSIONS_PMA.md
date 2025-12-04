# Guide pour corriger les permissions phpMyAdmin

## Erreur
```
#1044 - Access denied for user 'pma'@'localhost' to database 'madarsa'
```

## Solution rapide

### Méthode 1 : Via MySQL en ligne de commande (RECOMMANDÉ)

1. Ouvrez un terminal
2. Connectez-vous à MySQL en tant que root :

```bash
mysql -u root -p
```

3. Exécutez les commandes suivantes :

```sql
USE mysql;
GRANT ALL PRIVILEGES ON madarsa.* TO 'pma'@'localhost';
FLUSH PRIVILEGES;
EXIT;
```

### Méthode 2 : Via MySQL Workbench

1. Ouvrez MySQL Workbench
2. Connectez-vous en tant que root
3. Exécutez cette requête :

```sql
GRANT ALL PRIVILEGES ON madarsa.* TO 'pma'@'localhost';
FLUSH PRIVILEGES;
```

### Méthode 3 : Via le script SQL fourni

1. Ouvrez MySQL Workbench ou la ligne de commande MySQL
2. Connectez-vous en tant que root
3. Exécutez le fichier `grant_permissions.sql` :

```bash
mysql -u root -p < grant_permissions.sql
```

## Si l'utilisateur 'pma' n'existe pas

Si vous obtenez l'erreur "User 'pma'@'localhost' does not exist", créez d'abord l'utilisateur :

```sql
CREATE USER 'pma'@'localhost' IDENTIFIED BY 'votre_mot_de_passe';
GRANT ALL PRIVILEGES ON madarsa.* TO 'pma'@'localhost';
FLUSH PRIVILEGES;
```

Puis mettez à jour la configuration phpMyAdmin avec ce mot de passe.

## Vérifier les permissions

Pour vérifier que les permissions ont été accordées :

```sql
SHOW GRANTS FOR 'pma'@'localhost';
```

Vous devriez voir quelque chose comme :
```
GRANT USAGE ON *.* TO 'pma'@'localhost'
GRANT ALL PRIVILEGES ON `madarsa`.* TO 'pma'@'localhost'
```

## Solution alternative : Utiliser root dans phpMyAdmin

Si vous préférez utiliser root directement dans phpMyAdmin :

1. Dans phpMyAdmin, déconnectez-vous
2. Reconnectez-vous avec :
   - **Utilisateur** : `root`
   - **Mot de passe** : (votre mot de passe root, ou vide si pas de mot de passe)

## Donner toutes les permissions à pma sur toutes les bases

Si vous voulez que pma ait accès à toutes les bases (attention, moins sécurisé) :

```sql
GRANT ALL PRIVILEGES ON *.* TO 'pma'@'localhost';
FLUSH PRIVILEGES;
```

## Commandes complètes pour copier-coller

### Si vous avez un mot de passe pour root :
```sql
mysql -u root -p
-- Entrez votre mot de passe
GRANT ALL PRIVILEGES ON madarsa.* TO 'pma'@'localhost';
FLUSH PRIVILEGES;
EXIT;
```

### Si vous n'avez pas de mot de passe pour root :
```sql
mysql -u root
GRANT ALL PRIVILEGES ON madarsa.* TO 'pma'@'localhost';
FLUSH PRIVILEGES;
EXIT;
```

## Vérification

Après avoir exécuté les commandes :

1. Rafraîchissez phpMyAdmin (F5)
2. Essayez d'accéder à la base `madarsa`
3. Vous devriez maintenant pouvoir voir les tables

## Notes importantes

- Les permissions doivent être accordées par un utilisateur ayant les privilèges `GRANT` (généralement root)
- Après avoir modifié les permissions, exécutez toujours `FLUSH PRIVILEGES;`
- Si vous modifiez le mot de passe de pma, mettez à jour la configuration phpMyAdmin dans `config.inc.php`

