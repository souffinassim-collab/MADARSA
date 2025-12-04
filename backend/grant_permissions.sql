-- Script SQL pour donner les permissions à l'utilisateur pma (phpMyAdmin)
-- Exécutez ce script en tant qu'utilisateur root dans MySQL

-- Option 1 : Donner tous les privilèges à pma sur la base madarsa
GRANT ALL PRIVILEGES ON madarsa.* TO 'pma'@'localhost';
FLUSH PRIVILEGES;

-- Option 2 : Si l'utilisateur pma n'existe pas, créez-le d'abord
-- CREATE USER 'pma'@'localhost' IDENTIFIED BY 'votre_mot_de_passe';
-- GRANT ALL PRIVILEGES ON madarsa.* TO 'pma'@'localhost';
-- FLUSH PRIVILEGES;

-- Vérifier les permissions
SHOW GRANTS FOR 'pma'@'localhost';

SELECT '✅ Permissions accordées avec succès!' AS message;

