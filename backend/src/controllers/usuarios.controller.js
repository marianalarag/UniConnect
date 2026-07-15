const pool = require('../config/db');

const buscarUsuarios = async (req, res, next) => {
  try {
    const { carrera, habilidad, excluir } = req.query;
    const filtros = [];
    const valores = [];

    if (carrera) {
      filtros.push('carrera LIKE ?');
      valores.push(`%${carrera}%`);
    }

    if (habilidad) {
      filtros.push('habilidades LIKE ?');
      valores.push(`%${habilidad}%`);
    }

    if (excluir) {
      filtros.push('id <> ?');
      valores.push(Number(excluir));
    }

    const where = filtros.length ? `WHERE ${filtros.join(' AND ')}` : '';
    const [usuarios] = await pool.query(
      `SELECT id, nombre, correo, carrera, generacion, bio, habilidades
       FROM usuarios
       ${where}
       ORDER BY nombre`,
      valores
    );

    res.json(usuarios);
  } catch (error) {
    next(error);
  }
};

const obtenerUsuario = async (req, res, next) => {
  try {
    const [usuarios] = await pool.query(
      `SELECT id, nombre, correo, carrera, generacion, bio, habilidades
       FROM usuarios
       WHERE id = ?`,
      [req.params.id]
    );

    if (!usuarios.length) {
      return res.status(404).json({ mensaje: 'Usuario no encontrado' });
    }

    res.json(usuarios[0]);
  } catch (error) {
    next(error);
  }
};

const actualizarUsuario = async (req, res, next) => {
  try {
    const { nombre, carrera, generacion, bio, habilidades } = req.body;

    await pool.query(
      `UPDATE usuarios
       SET nombre = COALESCE(?, nombre),
           carrera = ?,
           generacion = ?,
           bio = ?,
           habilidades = ?
       WHERE id = ?`,
      [nombre || null, carrera || null, generacion || null, bio || null, habilidades || null, req.params.id]
    );

    const [usuarios] = await pool.query(
      `SELECT id, nombre, correo, carrera, generacion, bio, habilidades
       FROM usuarios
       WHERE id = ?`,
      [req.params.id]
    );

    if (!usuarios.length) {
      return res.status(404).json({ mensaje: 'Usuario no encontrado' });
    }

    res.json(usuarios[0]);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  buscarUsuarios,
  obtenerUsuario,
  actualizarUsuario
};
