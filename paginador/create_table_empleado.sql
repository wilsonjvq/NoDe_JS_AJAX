CREATE DATABASE IF NOT EXISTS empresa CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE empresa;
CREATE TABLE IF NOT EXISTS empleado (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  cargo VARCHAR(100) NOT NULL,
  correo VARCHAR(120) NOT NULL UNIQUE,
  telefono VARCHAR(20) NULL
);
INSERT IGNORE INTO empleado (nombre,cargo,correo,telefono) VALUES
('Carlos Flores','Analista','carlos@example.com','951111111'),
('Rosa Mamani','Asistente','rosa@example.com','952222222'),
('Jorge Quispe','Desarrollador','jorge@example.com','953333333'),
('Elena Apaza','Administradora','elena@example.com','954444444'),
('Mario Condori','Técnico','mario@example.com','955555555'),
('Julia Hancco','Diseñadora','julia@example.com','956666666'),
('Pedro Sucari','Contador','pedro@example.com','957777777');
