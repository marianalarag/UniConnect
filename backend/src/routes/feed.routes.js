const express = require('express');
const { obtenerFeed } = require('../controllers/publicaciones.controller');

const router = express.Router();

router.get('/:usuario_id', obtenerFeed);

module.exports = router;
