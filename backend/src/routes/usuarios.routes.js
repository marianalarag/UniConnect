const express = require('express');
const {
  buscarUsuarios,
  obtenerUsuario,
  actualizarUsuario
} = require('../controllers/usuarios.controller');
const { listarConexionesAceptadas } = require('../controllers/conexiones.controller');

const router = express.Router();

router.get('/buscar', buscarUsuarios);
router.get('/:id/conexiones', listarConexionesAceptadas);
router.get('/:id', obtenerUsuario);
router.put('/:id', actualizarUsuario);

module.exports = router;
