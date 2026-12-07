SET NAMES utf8mb4;
CREATE DATABASE IF NOT EXISTS cinematicket CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE cinematicket;

CREATE TABLE IF NOT EXISTS users (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  nume VARCHAR(100) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  parola_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
CREATE TABLE IF NOT EXISTS categorii (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  nume VARCHAR(100) NOT NULL UNIQUE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
CREATE TABLE IF NOT EXISTS bilete (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id INT UNSIGNED NOT NULL,
  categorie_id INT UNSIGNED NULL,
  titlu VARCHAR(100) NOT NULL,
  gata BOOLEAN NOT NULL DEFAULT FALSE,
  tip ENUM('standard','vip','student') NOT NULL,
  sala TINYINT UNSIGNED NOT NULL,
  ora TIME NOT NULL,
  loc VARCHAR(10) NOT NULL,
  proiectie ENUM('2D','3D','IMAX') NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_bilete_user (user_id), INDEX idx_bilete_categorie (categorie_id),
  CONSTRAINT fk_bilete_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  CONSTRAINT fk_bilete_categorie FOREIGN KEY (categorie_id) REFERENCES categorii(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
INSERT INTO users (id, nume, email, parola_hash) VALUES
 (1, 'Ana Demo', 'ana@cinematicket.local', '$2b$10$Rg9naJddhf9DeHgKHtKWSubqa6U/khKFp7Dwzj1pF4vGEPT6YUfFy'),
 (2, 'Bogdan Demo', 'bogdan@cinematicket.local', '$2b$10$MhK11e01kR.anHNmsruTlOr3BYcgJJ3vtJkoLLx/g0EplN4nTh1jS')
ON DUPLICATE KEY UPDATE nume = VALUES(nume), parola_hash = VALUES(parola_hash);
INSERT INTO categorii (id, nume) VALUES (1, 'Acțiune'), (2, 'SF'), (3, 'Dramă'), (4, 'Comedie'), (5, 'Romantic') ON DUPLICATE KEY UPDATE nume = VALUES(nume);
INSERT INTO bilete (id, user_id, categorie_id, titlu, gata, tip, sala, ora, loc, proiectie) VALUES
 (1,1,1,'Avatar',FALSE,'standard',4,'19:30','A12','2D'),
 (2,1,3,'Oppenheimer',TRUE,'vip',2,'21:00','B07','IMAX'),
 (3,1,2,'Dune: Part Two',FALSE,'student',1,'18:00','C15','3D'),
 (4,1,2,'Interstellar',FALSE,'standard',3,'20:00','D08','IMAX'),
 (5,2,NULL,'Inception',FALSE,'vip',5,'22:00','E10','2D'),
 (6,2,5,'Titanic',FALSE,'vip',1,'14:03','A12','3D'),
 (7,2,4,'Barbie',FALSE,'student',4,'19:00','A13','IMAX') ON DUPLICATE KEY UPDATE user_id = VALUES(user_id), categorie_id = VALUES(categorie_id);
