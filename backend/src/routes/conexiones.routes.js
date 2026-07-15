const express = require('express');
const {
  crearConexion,
  actualizarConexion,
  listarSolicitudesPendientes
} = require('../controllers/conexiones.controller');

const router = express.Router();

router.post('/', crearConexion);
router.get('/pendientes/:usuario_id', listarSolicitudesPendientes);
router.patch('/:id', actualizarConexion);

module.exports = router;
