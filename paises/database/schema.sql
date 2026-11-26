CREATE DATABASE IF NOT EXISTS `Paises_7B`
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE `Paises_7B`;

CREATE TABLE IF NOT EXISTS `paises` (
  `pais_id` INT NOT NULL AUTO_INCREMENT,
  `pais_descripcion` VARCHAR(50) NOT NULL,
  PRIMARY KEY (`pais_id`),
  UNIQUE KEY `uk_paises_descripcion` (`pais_descripcion`)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS `provincias` (
  `pro_id` INT NOT NULL AUTO_INCREMENT,
  `pais_id` INT NOT NULL,
  `pro_descripcion` VARCHAR(50) NOT NULL,
  PRIMARY KEY (`pro_id`),
  UNIQUE KEY `uk_provincias_pais_descripcion` (`pais_id`, `pro_descripcion`),
  CONSTRAINT `fk_provincias_paises`
    FOREIGN KEY (`pais_id`) REFERENCES `paises` (`pais_id`)
    ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB;

INSERT IGNORE INTO `paises` (`pais_descripcion`) VALUES
  ('Argentina'), ('Bolivia'), ('Brasil'), ('Chile'), ('Colombia'),
  ('Costa Rica'), ('Cuba'), ('Ecuador'), ('El Salvador'), ('Guatemala'),
  ('Haití'), ('Honduras'), ('México'), ('Nicaragua'), ('Panamá'),
  ('Paraguay'), ('Perú'), ('República Dominicana'), ('Uruguay'), ('Venezuela');

INSERT IGNORE INTO `provincias` (`pais_id`, `pro_descripcion`)
SELECT p.`pais_id`, origen.`pro_descripcion`
FROM `paises` AS p
JOIN (
  SELECT 'Buenos Aires' AS `pro_descripcion` UNION ALL SELECT 'Catamarca'
  UNION ALL SELECT 'Chaco' UNION ALL SELECT 'Chubut' UNION ALL SELECT 'Córdoba'
  UNION ALL SELECT 'Corrientes' UNION ALL SELECT 'Entre Ríos' UNION ALL SELECT 'Formosa'
  UNION ALL SELECT 'Jujuy' UNION ALL SELECT 'La Pampa' UNION ALL SELECT 'La Rioja'
  UNION ALL SELECT 'Mendoza' UNION ALL SELECT 'Misiones' UNION ALL SELECT 'Neuquén'
  UNION ALL SELECT 'Río Negro' UNION ALL SELECT 'Salta' UNION ALL SELECT 'San Juan'
  UNION ALL SELECT 'San Luis' UNION ALL SELECT 'Santa Cruz' UNION ALL SELECT 'Santa Fe'
  UNION ALL SELECT 'Santiago del Estero' UNION ALL SELECT 'Tierra del Fuego'
  UNION ALL SELECT 'Tucumán' UNION ALL SELECT 'Ciudad Autónoma de Buenos Aires'
) AS origen
WHERE p.`pais_descripcion` = 'Argentina';
