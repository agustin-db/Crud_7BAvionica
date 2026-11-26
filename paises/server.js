require('dotenv').config();

const express = require('express');
const path = require('path');
const pool = require('./db');

const app = express();
const port = Number(process.env.PORT || 3000);

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

function descripcionValida(valor) {
  return typeof valor === 'string' && valor.trim().length >= 1 && valor.trim().length <= 50;
}

function idValido(valor) {
  return Number.isInteger(Number(valor)) && Number(valor) > 0;
}

app.get('/api/paises', async (_req, res, next) => {
  try {
    const [paises] = await pool.execute(
      'SELECT pais_id, pais_descripcion FROM paises ORDER BY pais_descripcion'
    );
    res.json(paises);
  } catch (error) {
    next(error);
  }
});

app.get('/api/paises/:id', async (req, res, next) => {
  try {
    if (!idValido(req.params.id)) return res.status(400).json({ error: 'ID inválido.' });
    const [paises] = await pool.execute(
      'SELECT pais_id, pais_descripcion FROM paises WHERE pais_id = ?',
      [Number(req.params.id)]
    );
    if (paises.length === 0) return res.status(404).json({ error: 'País no encontrado.' });
    res.json(paises[0]);
  } catch (error) {
    next(error);
  }
});

app.post('/api/paises', async (req, res, next) => {
  try {
    const { pais_descripcion } = req.body;
    if (!descripcionValida(pais_descripcion)) {
      return res.status(400).json({ error: 'La descripción debe tener entre 1 y 50 caracteres.' });
    }
    const [result] = await pool.execute(
      'INSERT INTO paises (pais_descripcion) VALUES (?)',
      [pais_descripcion.trim()]
    );
    res.status(201).json({ pais_id: result.insertId, pais_descripcion: pais_descripcion.trim() });
  } catch (error) {
    next(error);
  }
});

app.put('/api/paises/:id', async (req, res, next) => {
  try {
    const { pais_descripcion } = req.body;
    if (!idValido(req.params.id) || !descripcionValida(pais_descripcion)) {
      return res.status(400).json({ error: 'ID o descripción inválidos.' });
    }
    const [result] = await pool.execute(
      'UPDATE paises SET pais_descripcion = ? WHERE pais_id = ?',
      [pais_descripcion.trim(), Number(req.params.id)]
    );
    if (result.affectedRows === 0) return res.status(404).json({ error: 'País no encontrado.' });
    res.json({ pais_id: Number(req.params.id), pais_descripcion: pais_descripcion.trim() });
  } catch (error) {
    next(error);
  }
});

app.delete('/api/paises/:id', async (req, res, next) => {
  try {
    if (!idValido(req.params.id)) return res.status(400).json({ error: 'ID inválido.' });
    const [result] = await pool.execute('DELETE FROM paises WHERE pais_id = ?', [Number(req.params.id)]);
    if (result.affectedRows === 0) return res.status(404).json({ error: 'País no encontrado.' });
    res.status(204).end();
  } catch (error) {
    if (error.code === 'ER_ROW_IS_REFERENCED_2') {
      return res.status(409).json({ error: 'No se puede eliminar: el país tiene provincias asociadas.' });
    }
    next(error);
  }
});

app.use((error, _req, res, _next) => {
  console.error(error);
  if (error.code === 'ER_DUP_ENTRY') {
    return res.status(409).json({ error: 'Ya existe un país con esa descripción.' });
  }
  res.status(500).json({ error: 'Error interno de la aplicación.' });
});

app.listen(port, () => {
  console.log(`Aplicación disponible en http://localhost:${port}`);
});
