CREATE DATABASE IF NOT EXISTS universidad CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE universidad;
CREATE TABLE IF NOT EXISTS estudiantes (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  edad INT NOT NULL,
  carrera VARCHAR(100) NOT NULL,
  creado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
-- Datos opcionales para probar la aplicación
INSERT INTO estudiantes (nombre, edad, carrera) VALUES
('Ana Quispe', 20, 'Ingeniería de Sistemas'),
('Luis Mamani', 22, 'Ingeniería Civil');
