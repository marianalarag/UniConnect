const express = require('express');
const cors = require('cors');
const usuariosRoutes = require('./routes/usuarios.routes');
const conexionesRoutes = require('./routes/conexiones.routes');
const publicacionesRoutes = require('./routes/publicaciones.routes');
const feedRoutes = require('./routes/feed.routes');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, servicio: 'UniConnect API' });
});

app.use('/api/usuarios', usuariosRoutes);
app.use('/api/conexiones', conexionesRoutes);
app.use('/api/publicaciones', publicacionesRoutes);
app.use('/api/feed', feedRoutes);

app.use((_req, res) => {
  res.status(404).json({ mensaje: 'Ruta no encontrada' });
});

app.use((error, _req, res, _next) => {
  console.error(error);
  const status = error.status || 500;
  res.status(status).json({
    mensaje: error.message || 'Error interno del servidor'
  });
});

module.exports = app;
