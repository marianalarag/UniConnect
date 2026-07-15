const pool = require('../config/db');

const crearPublicacion = async (req, res, next) => {
  try {
    const { usuario_id, contenido } = req.body;

    if (!usuario_id || !contenido || !contenido.trim()) {
      return res.status(400).json({ mensaje: 'usuario_id y contenido son obligatorios' });
    }

    const [resultado] = await pool.query(
      `INSERT INTO publicaciones (usuario_id, contenido)
       VALUES (?, ?)`,
      [usuario_id, contenido.trim()]
    );

    res.status(201).json({
      id: resultado.insertId,
      usuario_id,
      contenido: contenido.trim()
    });
  } catch (error) {
    next(error);
  }
};

const obtenerFeed = async (req, res, next) => {
  try {
    const usuarioId = req.params.usuario_id;
    const [publicaciones] = await pool.query(
      `SELECT p.id, p.usuario_id, p.contenido, p.creada_en, u.nombre, u.carrera,
              (SELECT COUNT(*) FROM likes l WHERE l.publicacion_id = p.id) AS likes,
              EXISTS(
                SELECT 1 FROM likes l
                WHERE l.publicacion_id = p.id AND l.usuario_id = ?
              ) AS me_gusta
       FROM publicaciones p
       JOIN usuarios u ON u.id = p.usuario_id
       WHERE p.usuario_id = ?
          OR p.usuario_id IN (
            SELECT CASE WHEN usuario_id = ? THEN conectado_id ELSE usuario_id END
            FROM conexiones
            WHERE (usuario_id = ? OR conectado_id = ?)
              AND estado = 'aceptada'
          )
       ORDER BY p.creada_en DESC, p.id DESC`,
      [usuarioId, usuarioId, usuarioId, usuarioId, usuarioId]
    );

    res.json(publicaciones);
  } catch (error) {
    next(error);
  }
};

const alternarLike = async (req, res, next) => {
  try {
    const { usuario_id } = req.body;
    const publicacionId = req.params.id;

    if (!usuario_id) {
      return res.status(400).json({ mensaje: 'usuario_id es obligatorio' });
    }

    const [likesExistentes] = await pool.query(
      `SELECT id FROM likes
       WHERE publicacion_id = ? AND usuario_id = ?`,
      [publicacionId, usuario_id]
    );

    let meGusta = false;
    if (likesExistentes.length) {
      await pool.query('DELETE FROM likes WHERE id = ?', [likesExistentes[0].id]);
    } else {
      await pool.query(
        `INSERT INTO likes (publicacion_id, usuario_id)
         VALUES (?, ?)`,
        [publicacionId, usuario_id]
      );
      meGusta = true;
    }

    const [[conteo]] = await pool.query(
      `SELECT COUNT(*) AS likes
       FROM likes
       WHERE publicacion_id = ?`,
      [publicacionId]
    );

    res.json({ likes: conteo.likes, me_gusta: meGusta });
  } catch (error) {
    next(error);
  }
};

const crearComentario = async (req, res, next) => {
  try {
    const { usuario_id, contenido } = req.body;
    const publicacionId = req.params.id;

    if (!usuario_id || !contenido || !contenido.trim()) {
      return res.status(400).json({ mensaje: 'usuario_id y contenido son obligatorios' });
    }

    const [resultado] = await pool.query(
      `INSERT INTO comentarios (publicacion_id, usuario_id, contenido)
       VALUES (?, ?, ?)`,
      [publicacionId, usuario_id, contenido.trim()]
    );

    const [[comentario]] = await pool.query(
      `SELECT c.id, c.publicacion_id, c.usuario_id, c.contenido, c.creada_en, u.nombre
       FROM comentarios c
       JOIN usuarios u ON u.id = c.usuario_id
       WHERE c.id = ?`,
      [resultado.insertId]
    );

    res.status(201).json(comentario);
  } catch (error) {
    next(error);
  }
};

const listarComentarios = async (req, res, next) => {
  try {
    const [comentarios] = await pool.query(
      `SELECT c.id, c.publicacion_id, c.usuario_id, c.contenido, c.creada_en, u.nombre
       FROM comentarios c
       JOIN usuarios u ON u.id = c.usuario_id
       WHERE c.publicacion_id = ?
       ORDER BY c.creada_en ASC, c.id ASC`,
      [req.params.id]
    );

    res.json(comentarios);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  crearPublicacion,
  obtenerFeed,
  alternarLike,
  crearComentario,
  listarComentarios
};
