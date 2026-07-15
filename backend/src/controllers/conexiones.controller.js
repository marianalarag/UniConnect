const pool = require('../config/db');

const crearConexion = async (req, res, next) => {
  try {
    const { usuario_id, conectado_id } = req.body;

    if (!usuario_id || !conectado_id) {
      return res.status(400).json({ mensaje: 'usuario_id y conectado_id son obligatorios' });
    }

    if (Number(usuario_id) === Number(conectado_id)) {
      return res.status(400).json({ mensaje: 'No puedes conectarte contigo mismo' });
    }

    const [existentes] = await pool.query(
      `SELECT id, estado
       FROM conexiones
       WHERE (usuario_id = ? AND conectado_id = ?)
          OR (usuario_id = ? AND conectado_id = ?)`,
      [usuario_id, conectado_id, conectado_id, usuario_id]
    );

    if (existentes.length) {
      return res.status(409).json({
        mensaje: `Ya existe una conexion entre estos usuarios con estado "${existentes[0].estado}"`
      });
    }

    const [resultado] = await pool.query(
      `INSERT INTO conexiones (usuario_id, conectado_id, estado)
       VALUES (?, ?, 'pendiente')`,
      [usuario_id, conectado_id]
    );

    res.status(201).json({
      id: resultado.insertId,
      usuario_id,
      conectado_id,
      estado: 'pendiente'
    });
  } catch (error) {
    next(error);
  }
};

const actualizarConexion = async (req, res, next) => {
  try {
    const { estado } = req.body;
    const estadosPermitidos = ['aceptada', 'rechazada'];

    if (!estadosPermitidos.includes(estado)) {
      return res.status(400).json({ mensaje: 'estado debe ser aceptada o rechazada' });
    }

    const [resultado] = await pool.query(
      `UPDATE conexiones
       SET estado = ?
       WHERE id = ?`,
      [estado, req.params.id]
    );

    if (!resultado.affectedRows) {
      return res.status(404).json({ mensaje: 'Solicitud de conexion no encontrada' });
    }

    const [conexiones] = await pool.query(
      `SELECT c.*, solicitante.nombre AS solicitante, receptor.nombre AS receptor
       FROM conexiones c
       JOIN usuarios solicitante ON solicitante.id = c.usuario_id
       JOIN usuarios receptor ON receptor.id = c.conectado_id
       WHERE c.id = ?`,
      [req.params.id]
    );

    res.json(conexiones[0]);
  } catch (error) {
    next(error);
  }
};

const listarConexionesAceptadas = async (req, res, next) => {
  try {
    const usuarioId = req.params.id;
    const [conexiones] = await pool.query(
      `SELECT u.id, u.nombre, u.correo, u.carrera, u.generacion, u.bio, u.habilidades, c.id AS conexion_id
       FROM conexiones c
       JOIN usuarios u ON u.id = CASE
         WHEN c.usuario_id = ? THEN c.conectado_id
         ELSE c.usuario_id
       END
       WHERE (c.usuario_id = ? OR c.conectado_id = ?)
         AND c.estado = 'aceptada'
       ORDER BY u.nombre`,
      [usuarioId, usuarioId, usuarioId]
    );

    res.json(conexiones);
  } catch (error) {
    next(error);
  }
};

const listarSolicitudesPendientes = async (req, res, next) => {
  try {
    const [solicitudes] = await pool.query(
      `SELECT c.id, c.usuario_id, c.conectado_id, c.estado, c.creada_en,
              u.nombre, u.correo, u.carrera, u.generacion, u.bio, u.habilidades
       FROM conexiones c
       JOIN usuarios u ON u.id = c.usuario_id
       WHERE c.conectado_id = ?
         AND c.estado = 'pendiente'
       ORDER BY c.id DESC`,
      [req.params.usuario_id]
    );

    res.json(solicitudes);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  crearConexion,
  actualizarConexion,
  listarConexionesAceptadas,
  listarSolicitudesPendientes
};
