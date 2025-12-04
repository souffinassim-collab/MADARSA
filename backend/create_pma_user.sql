-- Script SQL pour créer l'utilisateur pma et lui donner les permissions
-- Exécutez ce script en tant qu'utilisateur root dans MySQL

-- Créer l'utilisateur pma s'il n'existe pas
-- Remplacez 'votre_mot_de_passe' par le mot de passe souhaité
CREATE USER IF NOT EXISTS 'pma'@'localhost' IDENTIFIED BY 'votre_mot_de_passe';

-- Donner tous les privilèges sur la base madarsa
GRANT ALL PRIVILEGES ON madarsa.* TO 'pma'@'localhost';

-- Appliquer les changements
FLUSH PRIVILEGES;

-- Vérifier les permissions
SHOW GRANTS FOR 'pma'@'localhost';

SELECT '✅ Utilisateur pma créé et permissions accordées!' AS message;

