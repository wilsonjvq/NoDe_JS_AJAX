const cuerpo = document.querySelector('#tabla-empleados');
const controles = document.querySelector('#controles-pagina');
const estado = document.querySelector('#estado');

async function cargarPagina(pagina = 1) {
  estado.textContent = 'Cargando registros...';
  try {
    const respuesta = await fetch(`paginador.php?pagina=${pagina}`);
    if (!respuesta.ok) throw new Error('Respuesta del servidor no válida');
    const resultado = await respuesta.json();
    cuerpo.innerHTML = '';

    if (resultado.datos.length === 0) {
      cuerpo.innerHTML = '<tr><td colspan="5">No hay empleados registrados.</td></tr>';
    } else {
      resultado.datos.forEach((empleado) => {
        const fila = document.createElement('tr');
        [empleado.id, empleado.nombre, empleado.cargo, empleado.correo, empleado.telefono || '—']
          .forEach((valor) => {
            const celda = document.createElement('td');
            celda.textContent = valor;
            fila.appendChild(celda);
          });
        cuerpo.appendChild(fila);
      });
    }

    controles.innerHTML = '';
    for (let numero = 1; numero <= resultado.totalPaginas; numero++) {
      const boton = document.createElement('button');
      boton.type = 'button';
      boton.textContent = numero;
      boton.className = numero === resultado.pagina ? 'pagina activa' : 'pagina';
      boton.setAttribute('aria-label', `Ir a la página ${numero}`);
      boton.addEventListener('click', () => cargarPagina(numero));
      controles.appendChild(boton);
    }
    estado.textContent = `Página ${resultado.pagina} de ${resultado.totalPaginas} · ${resultado.total} empleados`;
  } catch (error) {
    estado.textContent = 'No se pudo cargar la paginación. Compruebe PHP, MySQL y la conexión.';
    console.error(error);
  }
}

cargarPagina(1);
