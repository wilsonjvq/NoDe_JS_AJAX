import { useEffect, useState } from 'react';
import axios from 'axios';

const API = 'http://localhost:3001/api/estudiantes';
const inicial = { nombre: '', edad: '', carrera: '' };

export default function App() {
  const [estudiantes, setEstudiantes] = useState([]);
  const [form, setForm] = useState(inicial);
  const [editando, setEditando] = useState(null);
  const [mensaje, setMensaje] = useState('');
  const [cargando, setCargando] = useState(false);

  const cargar = async () => {
    try { const { data } = await axios.get(API); setEstudiantes(data); }
    catch { setMensaje('No se pudo cargar la lista. Verifique que el backend y MySQL estén activos.'); }
  };
  useEffect(() => { cargar(); }, []);

  const cambiar = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const guardar = async (e) => {
    e.preventDefault(); setCargando(true); setMensaje('');
    try {
      if (editando) await axios.put(`${API}/${editando}`, form);
      else await axios.post(API, form);
      setForm(inicial); setEditando(null); await cargar();
      setMensaje(editando ? 'Registro actualizado correctamente.' : 'Estudiante registrado correctamente.');
    } catch (error) { setMensaje(error.response?.data?.mensaje || 'Ocurrió un error al guardar.'); }
    finally { setCargando(false); }
  };
  const editar = (e) => { setForm({ nombre: e.nombre, edad: String(e.edad), carrera: e.carrera }); setEditando(e.id); window.scrollTo({ top: 0, behavior: 'smooth' }); };
  const eliminar = async (id) => {
    if (!window.confirm('¿Está seguro de eliminar este estudiante?')) return;
    try { await axios.delete(`${API}/${id}`); await cargar(); setMensaje('Registro eliminado.'); }
    catch (error) { setMensaje(error.response?.data?.mensaje || 'No se pudo eliminar.'); }
  };
  const cancelar = () => { setForm(inicial); setEditando(null); };

  return <main className="contenedor">
    <header><span className="eyebrow">SISTEMA ACADÉMICO · CRUD</span><h1>Gestión de estudiantes</h1><p>Registra, consulta, modifica y elimina información académica.</p></header>
    <section className="panel"><h2>{editando ? 'Editar estudiante' : 'Registrar estudiante'}</h2>
      <form onSubmit={guardar} className="formulario">
        <label>Nombre completo<input name="nombre" value={form.nombre} onChange={cambiar} placeholder="Ej. María Pérez" maxLength="100" required /></label>
        <label>Edad<input name="edad" type="number" min="1" max="120" value={form.edad} onChange={cambiar} placeholder="Ej. 20" required /></label>
        <label>Carrera<input name="carrera" value={form.carrera} onChange={cambiar} placeholder="Ej. Ingeniería de Sistemas" maxLength="100" required /></label>
        <div className="acciones"><button disabled={cargando} type="submit">{cargando ? 'Procesando...' : editando ? 'Guardar cambios' : 'Agregar estudiante'}</button>{editando && <button className="secundario" type="button" onClick={cancelar}>Cancelar</button>}</div>
      </form>{mensaje && <p className="mensaje" role="status">{mensaje}</p>}
    </section>
    <section className="panel"><div className="titulo-lista"><div><h2>Lista de estudiantes</h2><p>Registros almacenados en MySQL</p></div><span className="contador">{estudiantes.length} registros</span></div>
      {estudiantes.length === 0 ? <p className="vacio">Todavía no hay estudiantes registrados.</p> : <div className="tabla-wrap"><table><thead><tr><th>ID</th><th>Nombre</th><th>Edad</th><th>Carrera</th><th>Acciones</th></tr></thead><tbody>{estudiantes.map(e => <tr key={e.id}><td>{e.id}</td><td>{e.nombre}</td><td>{e.edad}</td><td>{e.carrera}</td><td className="botones"><button className="editar" onClick={() => editar(e)}>Editar</button><button className="borrar" onClick={() => eliminar(e.id)}>Eliminar</button></td></tr>)}</tbody></table></div>}
    </section><footer>Proyecto académico · Node.js · Express · React · MySQL</footer>
  </main>;
}
