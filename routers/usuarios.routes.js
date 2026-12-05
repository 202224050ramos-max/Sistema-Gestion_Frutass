const express = require('express');
const router = express.Router();
const usuarioControl = require('../control/usuariocontrol');

// RUTAS PUBLICAS (sin token) - necesarias para poder autenticarse

// POST /registro - crear un usuario nuevo
router.post('/registro', usuarioControl.registro);

// POST /login - validar credenciales y obtener un token JWT
router.post('/login', usuarioControl.login);

module.exports = router;
