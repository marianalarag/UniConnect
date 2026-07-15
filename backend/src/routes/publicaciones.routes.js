const express = require('express');
const {
  crearPublicacion,
  alternarLike,
  crearComentario,
  listarComentarios
} = require('../controllers/publicaciones.controller');

const router = express.Router();

router.post('/', crearPublicacion);
router.post('/:id/like', alternarLike);
router.post('/:id/comentarios', crearComentario);
router.get('/:id/comentarios', listarComentarios);

module.exports = router;
