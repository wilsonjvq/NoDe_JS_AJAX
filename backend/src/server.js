const express = require('express');
const cors = require('cors');
require('dotenv').config();
const db = require('./db');

const app = express();
const PORT = Number(process.env.PORT || 3001);
app.use(cors({ origin: 'http://localhost:5173' }));
app.use(express.json());

app.get('/api/health', async (_req, res) => {
  try { await db.query('SELECT 1'); res.json({ estado: 'correcto', baseDatos: 'conectada' }); }
  catch (error) { res.status(500).json({ mensaje: 'No se pudo conectar con MySQL', detalle: error.message }); }
});

app.get('/api/estudiantes', async (_req, res) => {
  try {
    const [rows] = await db.query('SELECT id, nombre, edad, carrera FROM estudiantes ORDER BY id DESC');
    res.json(rows);
  } catch (error) { res.status(500).json({ mensaje: 'Error al consultar estudiantes' }); }
});

app.post('/api/estudiantes', async (req, res) => {
  const { nombre, edad, carrera } = req.body;
  if (!nombre?.trim() || !carrera?.trim() || !Number.isInteger(Number(edad)) || Number(edad) < 1 || Number(edad) > 120)
    return res.status(400).json({ mensaje: 'Ingrese nombre, carrera y una edad válida (1 a 120).' });
  try {
    const [result] = await db.query('INSERT INTO estudiantes (nombre, edad, carrera) VALUES (?, ?, ?)', [nombre.trim(), Number(edad), carrera.trim()]);
    res.status(201).json({ mensaje: 'Estudiante registrado', id: result.insertId });
  } catch (error) { res.status(500).json({ mensaje: 'Error al registrar estudiante' }); }
});

app.put('/api/estudiantes/:id', async (req, res) => {
  const id = Number(req.params.id); const { nombre, edad, carrera } = req.body;
  if (!Number.isInteger(id) || id < 1) return res.status(400).json({ mensaje: 'Identificador inválido.' });
  if (!nombre?.trim() || !carrera?.trim() || !Number.isInteger(Number(edad)) || Number(edad) < 1 || Number(edad) > 120)
    return res.status(400).json({ mensaje: 'Datos incompletos o edad inválida.' });
  try {
    const [result] = await db.query('UPDATE estudiantes SET nombre=?, edad=?, carrera=? WHERE id=?', [nombre.trim(), Number(edad), carrera.trim(), id]);
    if (!result.affectedRows) return res.status(404).json({ mensaje: 'No se encontró el estudiante.' });
    res.json({ mensaje: 'Estudiante actualizado' });
  } catch (error) { res.status(500).json({ mensaje: 'Error al actualizar estudiante' }); }
});

app.delete('/api/estudiantes/:id', async (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id < 1) return res.status(400).json({ mensaje: 'Identificador inválido.' });
  try {
    const [result] = await db.query('DELETE FROM estudiantes WHERE id=?', [id]);
    if (!result.affectedRows) return res.status(404).json({ mensaje: 'No se encontró el estudiante.' });
    res.json({ mensaje: 'Estudiante eliminado' });
  } catch (error) { res.status(500).json({ mensaje: 'Error al eliminar estudiante' }); }
});

app.use((err, _req, res, _next) => { console.error(err); res.status(500).json({ mensaje: 'Error interno del servidor' }); });
app.listen(PORT, () => console.log(`API disponible en http://localhost:${PORT}`));
