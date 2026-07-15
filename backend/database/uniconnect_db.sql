DROP DATABASE IF EXISTS uniconnect_db;
CREATE DATABASE uniconnect_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE uniconnect_db;

CREATE TABLE usuarios (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(120) NOT NULL,
  correo VARCHAR(150) UNIQUE NOT NULL,
  carrera VARCHAR(100),
  generacion VARCHAR(9),
  bio TEXT,
  habilidades VARCHAR(255)
);

CREATE TABLE conexiones (
  id INT AUTO_INCREMENT PRIMARY KEY,
  usuario_id INT NOT NULL,
  conectado_id INT NOT NULL,
  estado ENUM('pendiente','aceptada','rechazada') DEFAULT 'pendiente',
  creada_en DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE,
  FOREIGN KEY (conectado_id) REFERENCES usuarios(id) ON DELETE CASCADE,
  UNIQUE KEY un_conexion (usuario_id, conectado_id),
  CONSTRAINT chk_conexion_distinta CHECK (usuario_id <> conectado_id)
);

CREATE TABLE publicaciones (
  id INT AUTO_INCREMENT PRIMARY KEY,
  usuario_id INT NOT NULL,
  contenido TEXT NOT NULL,
  creada_en DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE
);

CREATE TABLE likes (
  id INT AUTO_INCREMENT PRIMARY KEY,
  publicacion_id INT NOT NULL,
  usuario_id INT NOT NULL,
  FOREIGN KEY (publicacion_id) REFERENCES publicaciones(id) ON DELETE CASCADE,
  FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE,
  UNIQUE KEY un_like (publicacion_id, usuario_id)
);

CREATE TABLE comentarios (
  id INT AUTO_INCREMENT PRIMARY KEY,
  publicacion_id INT NOT NULL,
  usuario_id INT NOT NULL,
  contenido VARCHAR(500) NOT NULL,
  creada_en DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (publicacion_id) REFERENCES publicaciones(id) ON DELETE CASCADE,
  FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE
);

INSERT INTO usuarios (nombre, correo, carrera, generacion, bio, habilidades) VALUES
('Mariana Lara', 'mariana.torres@uni.edu', 'Ingenieria en Software', '2024', 'Frontend developer interesada en productos educativos.', 'React, CSS, UX, JavaScript'),
('Diego Ramirez', 'diego.ramirez@uni.edu', 'Ingenieria en Software', '2023', 'Backend developer con gusto por APIs limpias.', 'Node.js, Express, MySQL, Docker'),
('Camila Soto', 'camila.soto@uni.edu', 'Administracion', '2022', 'Egresada enfocada en analisis de negocio y operaciones.', 'Excel, Power BI, Liderazgo, SQL'),
('Luis Hernandez', 'luis.hernandez@uni.edu', 'Diseno Grafico', '2025', 'Disenador UI con interes en accesibilidad.', 'Figma, Branding, UX, Ilustracion'),
('Valeria Cruz', 'valeria.cruz@uni.edu', 'Mercadotecnia', '2021', 'Especialista en contenido y estrategias digitales.', 'SEO, Copywriting, Analitica, Redes sociales'),
('Andres Molina', 'andres.molina@uni.edu', 'Ingenieria Industrial', '2024', 'Estudiante interesado en mejora continua y datos.', 'Lean, Python, SQL, Power BI');

INSERT INTO conexiones (usuario_id, conectado_id, estado) VALUES
(1, 2, 'aceptada'),
(1, 4, 'aceptada'),
(3, 1, 'pendiente'),
(5, 2, 'rechazada'),
(6, 3, 'aceptada');

INSERT INTO publicaciones (usuario_id, contenido, creada_en) VALUES
(1, 'Hoy avance en mi portafolio con una seccion nueva de proyectos React.', '2026-07-10 09:30:00'),
(2, 'Estoy documentando una API REST con buenas practicas para errores y validaciones.', '2026-07-10 10:20:00'),
(3, 'Busco recomendaciones para presentar indicadores de operacion en dashboards ejecutivos.', '2026-07-11 08:45:00'),
(4, 'Comparti un rediseño de interfaz para una app universitaria enfocada en accesibilidad.', '2026-07-11 12:00:00'),
(5, 'Estoy probando una estrategia de contenido para perfiles profesionales de egresados.', '2026-07-12 16:10:00'),
(6, 'Aprendi a cruzar datos de inventario con SQL para detectar cuellos de botella.', '2026-07-12 18:25:00');

INSERT INTO likes (publicacion_id, usuario_id) VALUES
(1, 2),
(1, 4),
(2, 1),
(4, 1),
(6, 3);

INSERT INTO comentarios (publicacion_id, usuario_id, contenido) VALUES
(1, 2, 'Se ve muy bien, comparte el repo cuando puedas.'),
(2, 1, 'Me interesa ver como manejaste las respuestas 409.'),
(4, 1, 'Gran enfoque en accesibilidad.'),
(6, 3, 'Ese cruce tambien sirve para reportes mensuales.');
