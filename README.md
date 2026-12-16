# JS adicional: CRUD y paginador

Proyecto académico integrado con dos módulos independientes:

- **CRUD:** Node.js + Express + MySQL (API REST) y React + Axios (interfaz).
- **Paginador:** PHP + MySQL + JavaScript asíncrono (Fetch API/AJAX).

Consulta [`LEEME_PRIMERO.txt`](./LEEME_PRIMERO.txt) para los pasos detallados de instalación y ejecución. El informe completo está en `documentacion/`.

## Rutas principales

| Módulo | Ruta | Función |
|---|---|---|
| CRUD API | `backend/src/server.js` | Endpoints REST para estudiantes |
| Conexión CRUD | `backend/src/db.js` | Pool de conexiones MySQL |
| Interfaz CRUD | `frontend/src/App.jsx` | Formulario y tabla React |
| Paginador | `paginador/index.php` | Vista del listado |
| AJAX | `paginador/ajax.js` | Carga páginas sin recargar |
| Consulta paginada | `paginador/paginador.php` | Consulta LIMIT/OFFSET y respuesta JSON |

## Inicio rápido

1. Ejecuta `backend/sql/universidad.sql` en MySQL.
2. En `backend`, copia `.env.example` a `.env`, ajusta credenciales, ejecuta `npm install` y `npm start`.
3. En otra terminal, en `frontend`, ejecuta `npm install` y `npm run dev`; abre `http://localhost:5173`.
4. Para el paginador, importa `paginador/create_table_empleado.sql`, coloca `paginador/` en el directorio web de XAMPP y abre `http://localhost/paginador/`.

> Transparencia: el archivo RAR recibido permitió identificar la estructura y nombres de los archivos, pero no extraer el código fuente RAR5 en este entorno. El módulo de paginación incluido es una reconstrucción funcional basada en esos nombres y en el objetivo del ejercicio, no una copia literal del contenido comprimido.
