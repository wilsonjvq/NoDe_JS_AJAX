<!doctype html>
<html lang="es">
<head>
  <meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Paginador de empleados</title>
  <link rel="stylesheet" href="estilos.css">
</head>
<body>
  <main class="contenedor">
    <p class="etiqueta">EJERCICIO 02 · PHP + MYSQL + AJAX</p>
    <h1>Paginador de empleados</h1>
    <p class="intro">Consulta los registros por páginas sin recargar todo el documento.</p>
    <section class="tarjeta">
      <div class="encabezado"><h2>Directorio de empleados</h2><span class="chip">5 registros por página</span></div>
      <div class="tabla-contenedor"><table><thead><tr><th>ID</th><th>Nombre</th><th>Cargo</th><th>Correo</th><th>Teléfono</th></tr></thead><tbody id="tabla-empleados"><tr><td colspan="5">Cargando...</td></tr></tbody></table></div>
      <p id="estado" class="estado" aria-live="polite">Cargando registros...</p>
      <nav id="controles-pagina" class="paginacion" aria-label="Páginas"></nav>
    </section>
    <footer>Ejercicio de paginación · Consulta asíncrona mediante Fetch API</footer>
  </main>
  <script src="ajax.js"></script>
</body>
</html>
