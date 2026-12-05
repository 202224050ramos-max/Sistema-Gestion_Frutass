const express = require('express');
const router = express.Router();
const control = require('../control/frutas.control');
const decodeToken = require('../Middleware/decodeToken');

// TODAS las rutas del CRUD requieren un token valido (Authorization: Bearer <token>)
// El middleware decodeToken se ejecuta ANTES del controlador correspondiente.

// POST /fruta/alta - dar de alta una fruta
router.post('/alta', decodeToken, control.alta);

// DELETE /fruta/borrar/:id - borrar una fruta
router.delete('/borrar/:id', decodeToken, control.borrar);

// PUT /fruta/actualizar/:id - actualizar una fruta
router.put('/actualizar/:id', decodeToken, control.actualizar);

// GET /fruta/buscar - listar todas las frutas
router.get('/buscar', decodeToken, control.buscar);

// GET /fruta/buscarEspecifico/:id - buscar una fruta por id
router.get('/buscarEspecifico/:id', decodeToken, control.buscarEspecifico);

module.exports = router;
