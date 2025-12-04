-- Script SQL pour insérer des données de test dans la base MADARSA
-- Exécutez ce script dans MySQL Workbench ou via la ligne de commande MySQL

USE madarsa;

-- Nettoyer les données existantes (optionnel)
DELETE FROM quranprogress;
DELETE FROM attendance;
DELETE FROM payment;
DELETE FROM student;
DELETE FROM teacher;

-- Réinitialiser les auto-increment
ALTER TABLE quranprogress AUTO_INCREMENT = 1;
ALTER TABLE attendance AUTO_INCREMENT = 1;
ALTER TABLE payment AUTO_INCREMENT = 1;
ALTER TABLE student AUTO_INCREMENT = 1;
ALTER TABLE teacher AUTO_INCREMENT = 1;

-- Insérer des professeurs
INSERT INTO teacher (firstName, lastName, phone, createdAt, updatedAt) VALUES
('Cheikh', 'Amrani', '0555111111', NOW(), NOW()),
('Cheikha', 'Bouhafs', '0555222222', NOW(), NOW()),
('Cheikh', 'Dridi', '0555333333', NOW(), NOW());

-- Insérer des étudiants
INSERT INTO student (firstName, lastName, phone, guardianName, createdAt, updatedAt) VALUES
('Ahmed', 'Benali', '0555123456', 'Mohamed Benali', NOW(), NOW()),
('Fatima', 'Bouaziz', '0555234567', 'Ali Bouaziz', NOW(), NOW()),
('Omar', 'Khelifi', '0555345678', 'Hassan Khelifi', NOW(), NOW()),
('Aicha', 'Mansouri', '0555456789', 'Youssef Mansouri', NOW(), NOW()),
('Youssef', 'Touati', '0555567890', 'Said Touati', NOW(), NOW());

-- Insérer des présences (20 présences sur les 20 derniers jours)
INSERT INTO attendance (studentId, teacherId, status, delayMin, date) VALUES
(1, 1, 'PRESENT', 0, DATE_SUB(NOW(), INTERVAL 1 DAY)),
(2, 2, 'PRESENT', 0, DATE_SUB(NOW(), INTERVAL 1 DAY)),
(3, 3, 'LATE', 15, DATE_SUB(NOW(), INTERVAL 1 DAY)),
(4, 1, 'ABSENT', 0, DATE_SUB(NOW(), INTERVAL 1 DAY)),
(5, 2, 'PRESENT', 0, DATE_SUB(NOW(), INTERVAL 1 DAY)),
(1, 3, 'PRESENT', 0, DATE_SUB(NOW(), INTERVAL 2 DAY)),
(2, 1, 'LATE', 10, DATE_SUB(NOW(), INTERVAL 2 DAY)),
(3, 2, 'PRESENT', 0, DATE_SUB(NOW(), INTERVAL 2 DAY)),
(4, 3, 'PRESENT', 0, DATE_SUB(NOW(), INTERVAL 2 DAY)),
(5, 1, 'ABSENT', 0, DATE_SUB(NOW(), INTERVAL 2 DAY)),
(1, 2, 'PRESENT', 0, DATE_SUB(NOW(), INTERVAL 3 DAY)),
(2, 3, 'PRESENT', 0, DATE_SUB(NOW(), INTERVAL 3 DAY)),
(3, 1, 'LATE', 20, DATE_SUB(NOW(), INTERVAL 3 DAY)),
(4, 2, 'PRESENT', 0, DATE_SUB(NOW(), INTERVAL 3 DAY)),
(5, 3, 'PRESENT', 0, DATE_SUB(NOW(), INTERVAL 3 DAY)),
(1, 1, 'PRESENT', 0, DATE_SUB(NOW(), INTERVAL 4 DAY)),
(2, 2, 'ABSENT', 0, DATE_SUB(NOW(), INTERVAL 4 DAY)),
(3, 3, 'PRESENT', 0, DATE_SUB(NOW(), INTERVAL 4 DAY)),
(4, 1, 'LATE', 5, DATE_SUB(NOW(), INTERVAL 4 DAY)),
(5, 2, 'PRESENT', 0, DATE_SUB(NOW(), INTERVAL 4 DAY));

-- Insérer des paiements (3 paiements par étudiant pour les 3 derniers mois)
INSERT INTO payment (studentId, amountDZD, month, year, paidAt, method, note) VALUES
-- Étudiant 1 (Ahmed)
(1, 2500.00, MONTH(DATE_SUB(NOW(), INTERVAL 1 MONTH)), YEAR(DATE_SUB(NOW(), INTERVAL 1 MONTH)), NOW(), 'CASH', CONCAT('Paiement ', MONTH(DATE_SUB(NOW(), INTERVAL 1 MONTH)), '/', YEAR(DATE_SUB(NOW(), INTERVAL 1 MONTH)))),
(1, 2300.00, MONTH(DATE_SUB(NOW(), INTERVAL 2 MONTH)), YEAR(DATE_SUB(NOW(), INTERVAL 2 MONTH)), NOW(), 'CARD', CONCAT('Paiement ', MONTH(DATE_SUB(NOW(), INTERVAL 2 MONTH)), '/', YEAR(DATE_SUB(NOW(), INTERVAL 2 MONTH)))),
(1, 2700.00, MONTH(DATE_SUB(NOW(), INTERVAL 3 MONTH)), YEAR(DATE_SUB(NOW(), INTERVAL 3 MONTH)), NOW(), 'TRANSFER', CONCAT('Paiement ', MONTH(DATE_SUB(NOW(), INTERVAL 3 MONTH)), '/', YEAR(DATE_SUB(NOW(), INTERVAL 3 MONTH)))),
-- Étudiant 2 (Fatima)
(2, 2400.00, MONTH(DATE_SUB(NOW(), INTERVAL 1 MONTH)), YEAR(DATE_SUB(NOW(), INTERVAL 1 MONTH)), NOW(), 'CASH', CONCAT('Paiement ', MONTH(DATE_SUB(NOW(), INTERVAL 1 MONTH)), '/', YEAR(DATE_SUB(NOW(), INTERVAL 1 MONTH)))),
(2, 2600.00, MONTH(DATE_SUB(NOW(), INTERVAL 2 MONTH)), YEAR(DATE_SUB(NOW(), INTERVAL 2 MONTH)), NOW(), 'CARD', CONCAT('Paiement ', MONTH(DATE_SUB(NOW(), INTERVAL 2 MONTH)), '/', YEAR(DATE_SUB(NOW(), INTERVAL 2 MONTH)))),
(2, 2200.00, MONTH(DATE_SUB(NOW(), INTERVAL 3 MONTH)), YEAR(DATE_SUB(NOW(), INTERVAL 3 MONTH)), NOW(), 'TRANSFER', CONCAT('Paiement ', MONTH(DATE_SUB(NOW(), INTERVAL 3 MONTH)), '/', YEAR(DATE_SUB(NOW(), INTERVAL 3 MONTH)))),
-- Étudiant 3 (Omar)
(3, 2800.00, MONTH(DATE_SUB(NOW(), INTERVAL 1 MONTH)), YEAR(DATE_SUB(NOW(), INTERVAL 1 MONTH)), NOW(), 'CASH', CONCAT('Paiement ', MONTH(DATE_SUB(NOW(), INTERVAL 1 MONTH)), '/', YEAR(DATE_SUB(NOW(), INTERVAL 1 MONTH)))),
(3, 2500.00, MONTH(DATE_SUB(NOW(), INTERVAL 2 MONTH)), YEAR(DATE_SUB(NOW(), INTERVAL 2 MONTH)), NOW(), 'CARD', CONCAT('Paiement ', MONTH(DATE_SUB(NOW(), INTERVAL 2 MONTH)), '/', YEAR(DATE_SUB(NOW(), INTERVAL 2 MONTH)))),
(3, 2400.00, MONTH(DATE_SUB(NOW(), INTERVAL 3 MONTH)), YEAR(DATE_SUB(NOW(), INTERVAL 3 MONTH)), NOW(), 'TRANSFER', CONCAT('Paiement ', MONTH(DATE_SUB(NOW(), INTERVAL 3 MONTH)), '/', YEAR(DATE_SUB(NOW(), INTERVAL 3 MONTH)))),
-- Étudiant 4 (Aicha)
(4, 2300.00, MONTH(DATE_SUB(NOW(), INTERVAL 1 MONTH)), YEAR(DATE_SUB(NOW(), INTERVAL 1 MONTH)), NOW(), 'CASH', CONCAT('Paiement ', MONTH(DATE_SUB(NOW(), INTERVAL 1 MONTH)), '/', YEAR(DATE_SUB(NOW(), INTERVAL 1 MONTH)))),
(4, 2700.00, MONTH(DATE_SUB(NOW(), INTERVAL 2 MONTH)), YEAR(DATE_SUB(NOW(), INTERVAL 2 MONTH)), NOW(), 'CARD', CONCAT('Paiement ', MONTH(DATE_SUB(NOW(), INTERVAL 2 MONTH)), '/', YEAR(DATE_SUB(NOW(), INTERVAL 2 MONTH)))),
(4, 2600.00, MONTH(DATE_SUB(NOW(), INTERVAL 3 MONTH)), YEAR(DATE_SUB(NOW(), INTERVAL 3 MONTH)), NOW(), 'TRANSFER', CONCAT('Paiement ', MONTH(DATE_SUB(NOW(), INTERVAL 3 MONTH)), '/', YEAR(DATE_SUB(NOW(), INTERVAL 3 MONTH)))),
-- Étudiant 5 (Youssef)
(5, 2500.00, MONTH(DATE_SUB(NOW(), INTERVAL 1 MONTH)), YEAR(DATE_SUB(NOW(), INTERVAL 1 MONTH)), NOW(), 'CASH', CONCAT('Paiement ', MONTH(DATE_SUB(NOW(), INTERVAL 1 MONTH)), '/', YEAR(DATE_SUB(NOW(), INTERVAL 1 MONTH)))),
(5, 2400.00, MONTH(DATE_SUB(NOW(), INTERVAL 2 MONTH)), YEAR(DATE_SUB(NOW(), INTERVAL 2 MONTH)), NOW(), 'CARD', CONCAT('Paiement ', MONTH(DATE_SUB(NOW(), INTERVAL 2 MONTH)), '/', YEAR(DATE_SUB(NOW(), INTERVAL 2 MONTH)))),
(5, 2800.00, MONTH(DATE_SUB(NOW(), INTERVAL 3 MONTH)), YEAR(DATE_SUB(NOW(), INTERVAL 3 MONTH)), NOW(), 'TRANSFER', CONCAT('Paiement ', MONTH(DATE_SUB(NOW(), INTERVAL 3 MONTH)), '/', YEAR(DATE_SUB(NOW(), INTERVAL 3 MONTH))));

-- Insérer des progrès Coran (3 par étudiant)
INSERT INTO quranprogress (studentId, surah, fromAyah, toAyah, notes, recordedAt) VALUES
-- Étudiant 1 (Ahmed)
(1, 'Al-Fatiha', 1, 7, 'Mémorisation Al-Fatiha', NOW()),
(1, 'Al-Baqarah', 1, 20, 'Mémorisation Al-Baqarah', DATE_SUB(NOW(), INTERVAL 5 DAY)),
(1, 'Ali Imran', 1, 15, 'Mémorisation Ali Imran', DATE_SUB(NOW(), INTERVAL 10 DAY)),
-- Étudiant 2 (Fatima)
(2, 'Al-Fatiha', 1, 7, 'Mémorisation Al-Fatiha', NOW()),
(2, 'An-Nisa', 1, 25, 'Mémorisation An-Nisa', DATE_SUB(NOW(), INTERVAL 5 DAY)),
(2, 'Al-Maidah', 1, 18, 'Mémorisation Al-Maidah', DATE_SUB(NOW(), INTERVAL 10 DAY)),
-- Étudiant 3 (Omar)
(3, 'Al-Fatiha', 1, 7, 'Mémorisation Al-Fatiha', NOW()),
(3, 'Al-Baqarah', 20, 40, 'Mémorisation Al-Baqarah', DATE_SUB(NOW(), INTERVAL 5 DAY)),
(3, 'Al-Anam', 1, 20, 'Mémorisation Al-Anam', DATE_SUB(NOW(), INTERVAL 10 DAY)),
-- Étudiant 4 (Aicha)
(4, 'Al-Fatiha', 1, 7, 'Mémorisation Al-Fatiha', NOW()),
(4, 'Ali Imran', 15, 30, 'Mémorisation Ali Imran', DATE_SUB(NOW(), INTERVAL 5 DAY)),
(4, 'An-Nisa', 25, 45, 'Mémorisation An-Nisa', DATE_SUB(NOW(), INTERVAL 10 DAY)),
-- Étudiant 5 (Youssef)
(5, 'Al-Fatiha', 1, 7, 'Mémorisation Al-Fatiha', NOW()),
(5, 'Al-Maidah', 18, 35, 'Mémorisation Al-Maidah', DATE_SUB(NOW(), INTERVAL 5 DAY)),
(5, 'Al-Anam', 20, 40, 'Mémorisation Al-Anam', DATE_SUB(NOW(), INTERVAL 10 DAY));

SELECT '✅ Données de test insérées avec succès!' AS message;

